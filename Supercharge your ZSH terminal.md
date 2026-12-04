---

### Supercharge your ZSH terminal

Title alternative: Elevate your CLI experience with ZSH terminal

  

A comprehensive guide for setting your terminal for boosting productivity of CLI tasks for Developers. If you are still working with the same old boring terminal and want to make it better then this article is for you.

A step-by-step installation guide for ZSH accessories like theme and plugins.

---

> Todo: mention Git stars for all plugins

### Install iTerm2

> ToDo: instructions here

### Install `oh-my-zsh`

> ToDo: Write about what `oh-my-zsh` is.

> ToDo: Paste images of raw terminal and after the installation of `oh-my-zsh`

- Refer official website: [https://ohmyz.sh/#install](https://ohmyz.sh/#install) 
- Installation:

sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

- Run `$ omz update` to update and get the latest features in oh-my-zsh.

This installs the plain flavor of `oh-my-zsh`, which is just the tip of the iceberg. Now, we are good to start the customisations. Let us begin with the selection and installation of the theme.

### Updating the theme

- Theme options:   
    - Built-in ZSH themes: [https://github.com/ohmyzsh/ohmyzsh/wiki/Themes](https://github.com/ohmyzsh/ohmyzsh/wiki/Themes)  
    - External themes: [https://github.com/ohmyzsh/ohmyzsh/wiki/External-themes](https://github.com/ohmyzsh/ohmyzsh/wiki/External-themes)

In this article, we will be installing a popular theme (>44k Git ⭐’s at the time of writing this article) known as `powerlevel10k`.

- Official Git page: [https://github.com/romkatv/powerlevel10k#homebrew](https://github.com/romkatv/powerlevel10k#homebrew)
- Installation

git clone - depth=1 https://github.com/romkatv/powerlevel10k.git ${ZSH_CUSTOM:-$HOME/.oh-my-zsh/custom}/themes/powerlevel10k

- Open `~/.zshrc`
- Navigate to `ZSH_THEME` variable and change it to `ZSH_THEME="powerlevel10k/powerlevel10k"`
- And run source `~/.zshrc`
- Bingo, Now the theme is installed. Just close the terminal and restart. It should automatically prompt for customisations.

> ToDo: Paste the screenshots of customisation options prompted for the theme.

- The basic setup of the terminal is now done but guess what, we can make it even better with the plugins. This is like sprinkling some seasoning on the top of your favourite pizza. 

### Plugins

> ToDo: Also install and list plugins mentioned here: [https://catalins.tech/zsh-plugins/](https://catalins.tech/zsh-plugins/) and [https://linuxhandbook.com/best-zsh-plugins/](https://linuxhandbook.com/best-zsh-plugins/)

Plugins are optional add-ons but they significantly enrich your CLI experience.

- Official plugins ZSH: [https://github.com/ohmyzsh/ohmyzsh/wiki/Plugins](https://github.com/ohmyzsh/ohmyzsh/wiki/Plugins)
- Other awesome ZSH plugins: [https://github.com/unixorn/awesome-zsh-plugins](https://github.com/unixorn/awesome-zsh-plugins)

#### Syntax highlighting 

> ToDo: What does this do? What does the colours means (yellow, green, red etc)

> ToDo: Paste screenshots

This is incredibly useful command that highlights the command as we type. The colours make it easy to read and differentiate parts of the command. Without this, entire command would take the same colour (white) making the typo and error catching hard.

- Name of the plugin for syntax highting: `zsh-syntax-highlighting`
- Run the following to download plugin

git clone https://github.com/zsh-users/zsh-syntax-highlighting.git ${ZSH_CUSTOM:-~/.oh-my-zsh/custom}/plugins/zsh-syntax-highlighting

- Open `~/.zshrc`
- Navigate to `plugins`. Add the following:

plugins=(  
git  
zsh-syntax-highlighting  
)

- Source the `.zshrc` file (`source ~/.zshrc`) and done.

  

#### Autocompletion of commands

If you often write considerable amount of commands in the terminal, the chances are that you repeat most of them frequently.

This plugin provides an autocomplete feature based on your previous command history. If you want the use the completed command, then just press tab.

- Name of plugin: `Autosuggestion`
- Use the following commands for the downloading and using the plugin

  
git clone https://github.com/zsh-users/zsh-autosuggestions $ZSH_CUSTOM/plugins/zsh-autosuggestions

- add `zsh-autosuggestions` to `plugins`

---

### Bonus

> ToDo: Write about what alias are and how they make programming simple

Let us now create some general alias for transversing the directories.

- Open your `.zshrc` file via `vim ~/.zshrc`
- Look for `alias` section and add the following lines

alias ..="cd .."  
alias …="cd ../.."  
alias c="clear"

- Save and exit the file (`esc` and then `:wq`)
- Source the file (`source ~/.zshrc`). Now, the alias will start working seemlessly!