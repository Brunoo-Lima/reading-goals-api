export class ApiKeyNotFoundError extends Error {
  constructor() {
    super('API_KEY not found');
    this.name = 'ApiKeyNotFoundError';
  }
}

export class AgentCallLimitExceededError extends Error {
  constructor() {
    super('Agent tool call limit exceeded');
    this.name = 'AgentCallLimitExceededError';
  }
}
