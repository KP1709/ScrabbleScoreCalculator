# Scrabble Score Calculator
[![Netlify Status](https://api.netlify.com/api/v1/badges/88b1162f-6ee5-437e-a3bc-a3ba498c33ae/deploy-status)](https://app.netlify.com/projects/kareenapatel-scrabblescorecalculator/deploys)

## ⌨️ Tech stack
React / TypeScript / CSS / pnpm / APIs / Cypress (Testing) / Vitest (Testing) / Husky (Git Hooks) / YAML (GitHub Actions)

## 🍼 Introduction
Playing Scrabble, it can sometimes be difficult to calculate a word's score and if it's valid to use in the game. Therefore, I created my own version of a Scrabble calculator. Bonuses and multipliers can be added to calculate the correct score. 

## 🛠️ Features
- Check to see if user input is valid (English Only)
  - Checks to see if a word contains only alphabetic characters
  - Checks to see if a word is less than 15 letters
  - Checks to see if a word is in the dictionary (using Wiktionary)
  - Checks to see if a word can be created based on the number of tiles available
- Score for whole word is calculated
- Tried to maintain accessibility throughout the application
- Instructions available on the start screen as an openable and closable modal
- Can indicate which tiles have a double score or triple score and update the total word score 
- Can indicate which tiles are blank, update the total word score and limit the number
- Can apply the 50-point bonus for words with seven-letter tiles or longer
- Can indicate if the total word score doubles, triples or both
- Can reset multipliers and bonuses added to letters and/or whole word
- Error handling if either the API or database is down
- Instructions accessible at any point 
- Configure if word goes through dictionary check
- Change the application's appearance
- Store valid words in search history
  - Configure if search history is on or off and clear history if on
  - Only store if dictionary check is on  

<br>

## 🧠 Word validation outcome flow
```mermaid
  flowchart LR
    word([Enter Word]) --> checkWord{Should word be validated?}
      checkWord --> |No| final[Valid word]
      checkWord --> |Yes| checkSyntax{Valid characters entered?}
        checkSyntax --> |No| finalSyntax[Invalid syntax]
        checkSyntax --> |Yes| characterLength{More than 15 characters?}
          characterLength --> |Yes| finalLong[Too long]
          characterLength --> |No| dictionaryCheck{Word in dictionary?}
            dictionaryCheck --> |No| isError{Is Error?}
              isError --> |Yes| finalError[Error] 
              isError --> |No| unknown[Word unknown]  
            dictionaryCheck --> |Yes| producable{Word is producible?}
              producable --> |Yes| final
              producable --> |No| finalNoMake[Not playable]
```
<br>

## ⚡ Supabase --> Wiktionary
Originally, a Supabase database was connected and was used with Netlify serverless functions. This stored words which weren't in the free dictionary api. The database has been removed and replaced with Wiktionary (web scraping) for easier management. Later on the free dictionary api was removed because Wiktionary covered the same words available to check.

## 🧪 Experiment
### Testing valid words but with restrictions
- 'knickknacks' - there are too many 'k's in the word so it can't be produced in the game.
- 'counterbalancing' - there are more than 15 letters so it's can't be used in the game.

## 🕹️ Testing
- End-to-end tests are created using Cypress. Before pushing new code, the end-to-end tests will run. 
- Component tests and unit tests are created using Vitest. Before committing new code, tests for only changed files will run.   
- Husky is used for the pre-commit and pre-push checks.  
- Cypress tests and all Vitest tests run as part of GitHub Actions. Developer and dependabot pull requests will be checked.   
(This will save me from committing code and breaking functionality which I thought was working 😅) 

## 🔬 Analytics
This web tool uses Simple Analytics to track page views. They only track:
- The country the site was accessed from
- The browser it was accessed on
- The number of referrals (whether it was direct or elsewhere)
- The device the site was accessed on (mobile, tablet, desktop)
- Average time overall spent on the site

Simple Analytics makes sure user's privacy is value.  
Find out more - https://docs.simpleanalytics.com/introduction-to-legal 

## 🤖 AI-assisted Development
- Used GitHub Copilot to accelerate Vitest test development. All files were reviewed and refined to ensure suitable tests run.
- ChatGPT used to assist with configuring automated workflows executed by GitHub Actions with all files evaluated and adapted. 

## 📚 Resources
- Understanding how to push and retain objects in an array - https://stackoverflow.com/questions/70941970/pushing-objects-in-an-array-only-returns-last-object-pushed-in-react
- Using regex to test for alphabetic characters - https://stackoverflow.com/questions/6067592/regular-expression-to-match-only-alphabetic-characters
- Learn React Portal in 12 minutes by building a modal - https://www.youtube.com/watch?v=LyLa7dU5tp8
- Simple Analytics tool - https://www.simpleanalytics.com/
- Adding multiple themes in React (Noor Ul Usba) - https://javascript.plainenglish.io/easy-way-to-add-multiple-themes-in-react-app-ff45eeca67cb?gi=c7ddcebd3327

## 🗄️ Archive
### 📚 Netlify Function Resources
- Intro to Netlify Serverless functions - https://www.netlify.com/blog/intro-to-serverless-functions/
- Serverless function integration in React - https://www.freecodecamp.org/news/how-to-access-secret-api-keys-using-netlify-functions-in-a-react-app/
- Netlify and Supabase integration - https://www.netlify.com/integrations/supabase/
- Hiding API keys using Netlify - https://www.youtube.com/watch?v=m2Dr4L_Ab14
- Hiding API keys in Vite - https://devzibah.hashnode.dev/using-a-dotenv-file-to-store-and-use-api-keys-in-a-vite-built-react-app

### 🔧 APIs
- Dictionary API used - https://dictionaryapi.dev/
