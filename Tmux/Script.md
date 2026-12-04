**Table of content**:
- [[#Introduction]]
	- [[#About `Tmux`]]
	- [[#Some notable features]]
- [[#Installation guidelines]]
- [[#Tmux UI]]
- [[#Let's learn some terminology before the nose dive]]
- [[#Creating a `session`]]
	- [[#Useful `session` related commands]]
- [[#Creating panes]]
- [[#Creating windows]]
- [[#Accessory commands]]
	- [[#Enabling mouse support]]
	- [[#Copy mode]]
	- [[#List of shortcuts]]
- [[#References]]

# Introduction
[![Tmux Logo PNG Vector (SVG) Free Download](https://seeklogo.com/images/T/tmux-logo-E71523388A-seeklogo.com.png)

- Imagine you are working on server from the local machine and you take a coffee break, when you return you release the connection has been timed out and now there is no way to retain the previous connection and the command history. And if some process was running in the background it also got terminated with timeout. 
- *Explain the scenario when the computer power turns off and terminal commands and history is lost*
- This happened quite frequently with me when I was training Machine Learning models on AWS ec2 server SSH tunnelled with local. The jupyter notebook is lost, all the training progress has been lost. Trust me this is very annoying experience. 
- But what if I say that there exist a tool which was designed years ago but still very much relevant today; thanks to the maintainers and contributors of the project. It not only solve the basic problem but also comes with several advanced features. It keeps the process running even if the connection gets timed out, store all the command history, support multi-panel in single terminal instance and comes with many more cool features. 
- Let me introduce you to `Tmux`.
- `Tmux` stands for Terminal Multiplexer. And it does more than things than what it stand for!

## About `Tmux`
[![File:Tmux logo.svg - Wikimedia Commons](https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Tmux_logo.svg/1200px-Tmux_logo.svg.png)

- According to [Wikipedia](https://en.wikipedia.org/wiki/Tmux):
> **tmux** is an open-source terminal multiplexer for Unix-like operating systems. It allows multiple terminal sessions to be accessed simultaneously in a single window. It is useful for running more than one command-line program at the same time. It can also be used to detach processes from their controlling terminals, allowing remote sessions to remain active without being visible.
- First released on Nov 2007
- Written on C language
- Open source and build for Unix-like OS
- Similar to (but better than) GNU screen

## Some notable features
- Offers sessions that freely rebound from one virtual console to another
- Sessions run in background (even in detached state !!)
- Menus for interactive selection of running sessions, windows or clients
- Window can be linked to an arbitrary number of sessions
- Manage a whole swarm of screens, split displays, dashboards all at 
- vi-like or Emacs command mode (with auto completion) for managing tmux
- Vertical and horizontal Window split support


# Installation guidelines
- MacOS
	- `$ brew install tmux`

- Linux/ Debian OS
	- `$ sudo apt-get update`
	- `$ sudo apt-get install tmux`

- Windows
	- It is not straight-forward to install tmux in windows. 
	- However, you can follow instructions from [link-1](https://codeandkeep.com/Tmux-on-Windows/), [link-2](https://tao-of-tmux.readthedocs.io/en/latest/manuscript/99-windows-bash.html), and [link-3](https://deliciousbrains.com/tmux-for-local-development/) for installation.

- Once install check the installation
	- `tmux -V`
	- *paste expected output*


# Tmux UI
*paste updated labelled figure* 


# Let's learn some terminology before the nose dive
- ==Session==
	- the largest unit managed by Tmux.
	- it can easily attached/ detached
	- continues to run even if in detached state

- ==Window==
	- same tab that exists in the session
	- a session can have multiple windows
	- create/ switch multiple windows within a session

- ==Pane==
	- screen unit existing in the window
	- multiple panes can exist in a window

- ==Prefix==
	- `ctrl + b` acts as the base command (also known as prefix)


# Creating a `session`
- `$ tmux`
- Creating a named session:
	- `$ tmux new -s <session-name>`

## Useful `session` related commands 
- List all sessions
	- `$ tmux ls`
	- `$ tmux list-sessions`
	- `^b + s` (toggle mode)
- Detach a session
	- `^b + d`
- Re-attach the session
	- `$ tmux attach -t <session-name>`
- Rename the session
	- `$ tmux rename-session -t <old-name> <new-name>`
- Deleting a session
	- `$ tmux kill-session -t <session-name>`


# Creating panes
- Vertical split
	- `^b + %`
- Horizontal split
	- `^b + "`
- Switch between the panes
	- `^b + (→ /← /↑ /↓)`
- Exit a pane
	- `Exit`


# Creating windows
- Create a new window
	- `^b + c`
- Switch between windows
	- `^b + 0/1`
	- `^b + n/p`
	- `^b + w` (toggle mode)
- Rename the window
	- `^b + ,`
- Close a window
	- `Exit`


# Accessory commands
## Enabling mouse support
- `$ tmux`
- `^b + :` (tmux CLI mode)
- `:setw –g mouse`
- Hit `Enter`
- Done👍🏻

## Copy mode
- `^b + [`
- `^ + Space`
- `Alt + w`
- Enter `/q` to Exit

## List of shortcuts
- `^b + ?`


# Configuration file (`.tmux.conf`)
*To be added*

```ad-todo
Describe about the `.tmux.conf` configuration file
```


# References
- [TMUX commands](https://tmuxguide.readthedocs.io/en/latest/tmux/tmux.html)
- [Tmux Cheat Sheet & Quick Reference](https://tmuxcheatsheet.com/)
- [Official Github page](https://github.com/tmux/tmux)

