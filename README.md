# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

---

## How to Add This Project to GitHub

Here is a step-by-step guide to get your project code into a GitHub repository. You will need to run these commands in a terminal or command prompt on your own computer.

### 1. Initialize a Git Repository

Navigate to your project's root directory in your terminal and run the following command. This will create a new Git repository in your project folder.

```bash
git init -b main
```

### 2. Add and Commit Your Files

Next, you need to add all your project files to the repository and create your first "commit," which is a snapshot of your code.

```bash
# Add all the files to be tracked by Git
git add .

# Create a commit with a descriptive message
git commit -m "Initial commit of my HealthLink project"
```

### 3. Create a New Repository on GitHub

1.  Go to [GitHub.com](https://github.com) and log in.
2.  Click the **+** icon in the top-right corner and select **New repository**.
3.  Give your repository a name (e.g., `healthlink-portal`).
4.  **Important:** Leave the "Initialize this repository with:" options unchecked. You already have a project you want to push.
5.  Click **Create repository**.

### 4. Push Your Code to GitHub

After creating the repository, GitHub will show you a URL. Use that URL in the following commands to link your local repository to the one on GitHub and push your code.

**Remember to replace `your-username` and `your-repository-name` with your actual details.**

```bash
# Link your local repository to the remote one on GitHub
git remote add origin https://github.com/your-username/your-repository-name.git

# Push your code to GitHub
git push -u origin main
```

When you run `git push`, you will be prompted for your GitHub username and password. For the password, you must use a **Personal Access Token** that you've generated from GitHub's developer settings, not your regular account password.

And that's it! Your code will be on GitHub.