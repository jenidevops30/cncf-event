export interface PollOption {
  id: string;
  label: string;
  description: string;
  color: string;
}

export const POLL_OPTIONS: PollOption[] = [
  {
    id: 'new',
    label: 'Brand New to Docker',
    description: 'Heard about containers, never built or run one yet.',
    color: 'bg-[#2496ED]',
  },
  {
    id: 'basic',
    label: 'Run Commands Occasionally',
    description: 'Used docker run / docker compose, but Dockerfiles feel fuzzy.',
    color: 'bg-cyan-500',
  },
  {
    id: 'daily',
    label: 'Use Docker Daily',
    description: 'Write Dockerfiles regularly, here for multi-stage & best practices.',
    color: 'bg-amber-500',
  },
  {
    id: 'k8s',
    label: 'Deploying to Production',
    description: 'Ship containers to cloud servers and production environments.',
    color: 'bg-emerald-500',
  },
];

export type PollVotes = Record<string, number>;

export interface PollEntry {
  id: string;
  name: string;
  optionLabel: string;
}

const STORAGE_KEY = 'cncf_docker_poll_votes';
const ENTRIES_KEY = 'cncf_docker_poll_entries';
const CHANNEL_NAME = 'cncf_docker_poll';

export const EMPTY_VOTES: PollVotes = {
  new: 0,
  basic: 0,
  daily: 0,
  k8s: 0,
};

export function loadVotes(): PollVotes {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_VOTES };
    return { ...EMPTY_VOTES, ...JSON.parse(raw) };
  } catch {
    return { ...EMPTY_VOTES };
  }
}

export function saveVotes(votes: PollVotes): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(votes));
    const ch = new BroadcastChannel(CHANNEL_NAME);
    ch.postMessage({ type: 'votes-updated', votes });
    ch.close();
  } catch {
    // Ignore storage/channel errors in restricted contexts
  }
}

export function recordVote(optionId: string, name?: string): PollVotes {
  const current = loadVotes();
  const next = { ...current, [optionId]: (current[optionId] ?? 0) + 1 };
  if (name && name.trim()) {
    try {
      const opt = POLL_OPTIONS.find((o) => o.id === optionId);
      const entries: PollEntry[] = JSON.parse(localStorage.getItem(ENTRIES_KEY) || '[]');
      entries.unshift({
        id: `${Date.now()}`,
        name: name.trim(),
        optionLabel: opt?.label ?? optionId,
      });
      localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries.slice(0, 20)));
    } catch {
      // Ignore
    }
  }
  saveVotes(next);
  return next;
}

export function resetVotes(): PollVotes {
  const next = { ...EMPTY_VOTES };
  saveVotes(next);
  return next;
}

export function subscribeVotes(onChange: (votes: PollVotes) => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      onChange(loadVotes());
    }
  };
  window.addEventListener('storage', onStorage);

  let ch: BroadcastChannel | null = null;
  try {
    ch = new BroadcastChannel(CHANNEL_NAME);
    ch.onmessage = (e) => {
      if (e.data?.type === 'votes-updated' && e.data.votes) {
        onChange(e.data.votes);
      }
    };
  } catch {
    // BroadcastChannel not supported
  }

  return () => {
    window.removeEventListener('storage', onStorage);
    ch?.close();
  };
}
