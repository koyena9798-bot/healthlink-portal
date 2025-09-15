# HealthLink Portal

This is a Next.js project created in Firebase Studio.

---

## How to Add This Project to GitHub (from the beginning)

This guide will walk you through putting your project code into a new GitHub repository. You will need to run these commands in your own terminal or command prompt on your computer.

### Step 1: Initialize a Local Git Repository

First, you need to turn your project folder into a Git repository.

> **Optional - To truly start fresh:** If you've run `git` commands before, you might want to delete the old, hidden `.git` folder first. Be careful, as this cannot be undone. On Mac/Linux, run `rm -rf .git`. On Windows, run `rmdir /s /q .git`.

Now, initialize a new repository:

```bash
# This creates a new Git repository in your project folder
git init -b main
```

### Step 2: Add and Commit Your Files

Next, add all your project files to the repository and create your first "commit," which is like a snapshot of your code.

```bash
# Add all the files to be tracked by Git
git add .

# Create a commit with a descriptive message
git commit -m "Initial commit of my HealthLink project"
```

### Step 3: Create a New Repository on GitHub.com

1.  Go to [GitHub.com](https://github.com) and log in to your account.
2.  Click the **+** icon in the top-right corner and select **New repository**.
3.  Give your repository a name (e.g., `healthlink-portal`).
4.  You can make it Public or Private.
5.  **Important:** Do **NOT** check any of the boxes under "Initialize this repository with:".
6.  Click **Create repository**.

After creating it, GitHub will show you a URL for your new repository. Copy the HTTPS URL. It will look like `https://github.com/your-username/your-repo-name.git`.

### Step 4: Link Your Local Project to GitHub and Push

Now, use the URL you just copied to link your local project to the one on GitHub and push your code.

**Remember to replace the example URL with your actual repository URL.**

```bash
# Link your local repository to the remote one on GitHub
git remote add origin https://github.com/your-username/your-repo-name.git

# Push your code from your computer to GitHub
git push -u origin main
```

### Step 5: Authenticate with a Personal Access Token

When you run `git push`, you will be prompted for your GitHub username and password.

*   **Username:** Enter your GitHub username.
*   **Password:** **Do NOT use your regular GitHub password.** You must paste in a **Personal Access Token** that has the **`repo`** scope.

If you have posted your token publicly, please delete it and create a new one for your security. **Never share your tokens.**

---
