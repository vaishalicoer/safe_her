Local MongoDB quickstart:

- macOS with Homebrew:
  brew tap mongodb/brew
  brew install mongodb-community@7.0
  brew services start mongodb-community

- Or use MongoDB Atlas free tier and set MONGO_URL to your cluster connection string in .env
