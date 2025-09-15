# HealthLink Portal

This is a Next.js project created in Firebase Studio.

---

## How to Get This Project on Your Local Computer

There are two main ways to download your project code to your own computer.

### Method 1: Clone with Git (Recommended)

This is the best method because it allows you to keep your local code in sync with your work in Studio.

**Prerequisite:** You must first successfully push your project to a GitHub repository by following the steps in the sections below.

Once your code is on GitHub, open a terminal or command prompt **on your own computer** and run the following command. This will create a new folder named `health-management` containing all your project files.

```bash
git clone https://github.com/koyena9798/health-management.git
```

### Method 2: Download as a ZIP file (Simpler)

If you just want a one-time copy of your code and don't want to use Git on your local machine, you can download it as a ZIP file.

**Prerequisite:** You must first successfully push your project to a GitHub repository.

1.  Go to your repository page on GitHub: [https://github.com/koyena9798/health-management](https://github.com/koyena9798/health-management)
2.  Click the green **`< > Code`** button.
3.  In the dropdown menu that appears, click **"Download ZIP"**.
4.  This will save a `.zip` file of your entire project to your computer, which you can then unzip.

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
# If you get an error that "remote origin already exists", run this instead:
# git remote set-url origin https://github.com/your-username/your-repo-name.git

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
## Troubleshooting: Authentication Failed

If you see an error like `fatal: Authentication failed` or `Invalid username or token`, it means the credentials Git is using are incorrect.

### The Problem

Your computer might have saved an old, incorrect password or token. You need to make sure Git is using your new, correct Personal Access Token.

### The Solution: Force Git to Ask for a New Token

1.  **Generate a New Token:** Go to your [GitHub Personal Access Token settings](https://github.com/settings/tokens).
    *   Delete any old tokens you are no longer using (especially any you have posted publicly).
    *   Click **Generate new token**.
    *   Give it a name (like "My-Laptop-Key").
    *   **Crucially, you MUST check the box for `repo`** to give it the correct permissions.
    *   Click "Generate token" and copy the token immediately. You won't be able to see it again.

2.  **Update Your Credentials on Your Computer:** The easiest way to force Git to ask for the new token is to include your username in the remote URL.
    *   First, get your correct repository URL from GitHub (e.g., `https://github.com/koyena9798/health-management.git`).
    *   Now, run this command in your terminal, which will clear the old remote and add a new one that specifies your username. **Replace `<username>` and `<repo-url>` with your own details.**

    ```bash
    # This command removes the old, broken link
    git remote remove origin

    # This command adds a new link that includes your username to help force re-authentication
    git remote add origin https://<username>@<repo-url>

    # Example:
    # git remote add origin https://koyena9798@github.com/koyena9798/health-management.git
    ```

3.  **Push Again:** Now, try the push command one more time.

    ```bash
    git push -u origin main
    ```
    *   It should now prompt you for a **Password**.
    *   **Paste your new Personal Access Token** here.

This process ensures that you are using the correct, fresh credentials.
