// dialogue.js — every spoken line, and Kiko the cat's memory.
// One clear job: what characters say, and how it changes after you act.

export function kikoLine(state) {
  // Kiko remembers what Mira has already done and never repeats himself.
  if (state.lampLit) return 'Kiko purrs at the warm light. "Told you. Cats always know."';
  if (state.lampFilled && state.wickRaised) {
    return 'Kiko flicks his tail toward the lamp. "Oil in, wick up. All that is left is fire, keeper."';
  }
  if (state.wickRaised) {
    return 'Kiko sniffs the crank. "The wick is up now. The lamp still thirsts for oil, keeper."';
  }
  if (state.crankOiled) {
    return 'Kiko watches the crank turn. "Ha! It moves! Pull it, keeper — lift the wick."';
  }
  if (state.hasMatches) {
    return 'Kiko eyes the matchbox. "Fire in a box. Mind your whiskers, keeper."';
  }
  if (state.doorOpen) {
    return 'Kiko pads out of the cottage. "You found the matches. The lamp still needs oil and a raised wick."';
  }
  if (state.talkedToKiko === 0) {
    return 'Kiko the cat stretches. "The Great Lamp is dark, keeper. It needs oil, a raised wick, and fire — in that order."';
  }
  return 'Kiko yawns. "Oil the crank first, keeper. It has not turned since the storm."';
}

export function hotspotLine(state, id) {
  switch (id) {
    case 'lamp':
      if (state.lampLit) return 'The Great Lamp burns bright. Its beam sweeps the sea — dawn is safe now.';
      if (state.lampFilled && state.wickRaised) return 'The lamp is oiled and the wick is raised. It only needs fire — a match.';
      if (state.lampFilled) return 'The lamp is full of oil, but the wick sits too low to catch.';
      if (state.wickRaised) return 'The wick is raised, but the lamp is dry. It needs oil.';
      return 'The Great Lamp is dark and cold. The wick is down and the tank is dry.';
    case 'crank':
      if (state.wickRaised) return 'The crank has done its work — the wick stands tall in the lamp.';
      if (state.crankOiled) return 'The crank turns smoothly now. One good pull will raise the wick.';
      return 'The crank is rusted stiff. It will not turn — it needs oil first.';
    case 'door':
      if (state.doorOpen) return 'The cottage door stands open. Inside, the matchbox waits on the shelf.';
      return 'The cottage door is locked. The brass key should open it.';
    case 'oilShed':
      return 'The oil shed smells of lamp oil and old rope. The can in your hand is already full.';
    case 'bell':
      if (state.bellRung) return 'The tide bell still hums from your ring. The fishermen will know the light is coming.';
      return 'The tide bell hangs silent. Ringing it tells the fishing boats the light will return.';
    case 'kiko':
      return kikoLine(state);
    default:
      return 'Nothing more to see here.';
  }
}

export function useLine(state, itemId, hotspotId) {
  // Wrong combinations get a story answer, never silence.
  if (itemId === 'key' && hotspotId === 'door') return null; // handled by the puzzle
  if (itemId === 'key') return 'The brass key fits nothing here.';
  if (itemId === 'oilcan' && hotspotId === 'crank') return null;
  if (itemId === 'oilcan' && hotspotId === 'lamp') return null;
  if (itemId === 'oilcan') return 'You tip the oil can. Nothing here needs oil.';
  if (itemId === 'matches' && hotspotId === 'lamp') return null;
  if (itemId === 'matches') return 'You strike a match — it flares and dies. Save it for the lamp.';
  return 'That does not work here.';
}
