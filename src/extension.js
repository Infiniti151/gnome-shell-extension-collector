/**
SPDX-FileCopyrightText: 2023 mijorus
SPDX-FileCopyrightText: 2026 Infiniti151
SPDX-License-Identifier: GPL-3.0-or-later
**/

import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

export default class CollectorPipExtension extends Extension {
  #displaySignalId = 0;
  #actorSignalIds = new Map();

  enable() {
    this.#displaySignalId = global.display.connect('window-created', (_, window) => {
      const actor = window.get_compositor_private();
      if (!actor)
        return;

      const realizeId = actor.connect('realize', () => {
        this.#disconnectActorSignal(actor);
        this.#onWindowRealized(window);
      });

      this.#actorSignalIds.set(actor, realizeId);
    });
  }

  disable() {
    if (this.#displaySignalId) {
      global.display.disconnect(this.#displaySignalId);
      this.#displaySignalId = 0;
    }

    for (const [actor, signalId] of this.#actorSignalIds.entries()) {
      try {
        actor.disconnect(signalId);
      } catch {
        // Actor may already be destroyed
      }
    }
    this.#actorSignalIds.clear();
  }

  #disconnectActorSignal(actor) {
    const signalId = this.#actorSignalIds.get(actor);
    if (!signalId)
      return;

    try {
      actor.disconnect(signalId);
    } catch {
      // Actor may already be destroyed
    }
    this.#actorSignalIds.delete(actor);
  }

  #onWindowRealized(window) {
    if (
      window.get_gtk_application_id() === 'it.mijorus.collector' &&
      window.get_title() === 'CollectorMainWindow'
    ) {
      if (typeof window.raise_and_make_recent === 'function') {
        window.raise_and_make_recent();
      } else if (typeof window.raise === 'function') {
        window.raise();
      }

      if (typeof window.make_above === 'function')
        window.make_above();

      if (typeof window.stick === 'function')
        window.stick();
    }
  }
}