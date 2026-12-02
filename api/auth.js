if (!process.env.APP_USERS && !process.env.APP_USERS_EXTRA) {
    return res.status(500).json({ error: 'APP_USERS não configurado no Vercel.' });
  }

  let users;
  try {
    const parseUsers = (raw) => (raw ? JSON.parse(raw) : {});
    users = {
      ...parseUsers(process.env.APP_USERS),
      ...parseUsers(process.env.APP_USERS_EXTRA),
    };
  } catch (e) {
    return res.status(500).json({ error: 'APP_USERS com formato inválido.' });
  }

