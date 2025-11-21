#!/bin/bash
# Add Homebrew to bash profile
echo 'export PATH=$PATH:/opt/homebrew/bin' >> ~/.bash_profile
# Add Homebrew to zsh profile (just in case)
echo 'export PATH=$PATH:/opt/homebrew/bin' >> ~/.zshrc

echo "Success! The path has been updated."
echo "Please close and reopen your terminal, or run: source ~/.bash_profile"
