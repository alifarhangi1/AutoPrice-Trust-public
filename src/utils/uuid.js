export function getOrCreateUUID() {
    let uuid = localStorage.getItem('user_uuid');
    if (!uuid) {
      uuid = crypto.randomUUID(); // Generates a new UUID
      localStorage.setItem('user_uuid', uuid);
    }
    return uuid;
  }
  