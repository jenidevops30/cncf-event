export interface QuizQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    prompt: 'Why do we copy package*.json before copying the rest of the source code?',
    options: [
      'Docker requires package.json to be at the root',
      'To preserve the npm install layer cache when only source code changes',
      'To reduce the size of package.json',
    ],
    correctIndex: 1,
    explanation:
      'Docker caches each layer. If package*.json has not changed, Docker reuses the cached npm install layer even when your app code changes.',
  },
  {
    prompt: 'What does COPY --from=builder /app/dist /usr/share/nginx/html do?',
    options: [
      'Copies built static files from the builder stage into the runtime image',
      'Downloads dist/ from Docker Hub',
      'Runs npm run build inside nginx',
    ],
    correctIndex: 0,
    explanation:
      'Multi-stage builds let you copy only the compiled artifacts from an earlier named stage, leaving Node.js and devDependencies behind.',
  },
  {
    prompt: 'Which file prevents node_modules and .git from being sent to the Docker daemon?',
    options: ['.gitignore', '.dockerignore', 'package-lock.json'],
    correctIndex: 1,
    explanation:
      '.dockerignore filters the build context before it is sent to dockerd, speeding up builds and preventing accidental secret leaks.',
  },
  {
    prompt: 'What is the difference between EXPOSE 3000 in a Dockerfile and -p 3000:3000 in docker run?',
    options: [
      'EXPOSE publishes the port to the host automatically',
      'EXPOSE only documents the port; -p actually publishes it on the host',
      'They do the exact same thing',
    ],
    correctIndex: 1,
    explanation:
      'EXPOSE is metadata/documentation. To reach the container from your host machine, you must map the port with -p.',
  },
  {
    prompt: 'Which command opens an interactive shell inside a running container named web?',
    options: [
      'docker logs -f web',
      'docker exec -it web /bin/sh',
      'docker build -it web',
    ],
    correctIndex: 1,
    explanation:
      'docker exec -it runs an interactive command (like /bin/sh) inside an already-running container.',
  },
];

export interface QuizSubmission {
  id: string;
  name: string;
  score: number;
  total: number;
  submittedAt: string;
}

const STORAGE_KEY = 'cncf_docker_quiz_submissions';
const CHANNEL_NAME = 'cncf_docker_quiz';

export function loadQuizSubmissions(): QuizSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveQuizSubmission(name: string, score: number, total: number): QuizSubmission[] {
  const current = loadQuizSubmissions();
  const next: QuizSubmission[] = [
    {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      score,
      total,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
    ...current,
  ];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    const ch = new BroadcastChannel(CHANNEL_NAME);
    ch.postMessage({ type: 'quiz-updated', submissions: next });
    ch.close();
  } catch {
    // Ignore storage/channel errors
  }
  return next;
}

export function clearQuizSubmissions(): QuizSubmission[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
    const ch = new BroadcastChannel(CHANNEL_NAME);
    ch.postMessage({ type: 'quiz-updated', submissions: [] });
    ch.close();
  } catch {
    // Ignore
  }
  return [];
}

export function subscribeQuizSubmissions(
  onChange: (submissions: QuizSubmission[]) => void
): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      onChange(loadQuizSubmissions());
    }
  };
  window.addEventListener('storage', onStorage);

  let ch: BroadcastChannel | null = null;
  try {
    ch = new BroadcastChannel(CHANNEL_NAME);
    ch.onmessage = (e) => {
      if (e.data?.type === 'quiz-updated' && Array.isArray(e.data.submissions)) {
        onChange(e.data.submissions);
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
