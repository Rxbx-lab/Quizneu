let Fragenindex = 0
const Fragen = [{
    frage: "Was ist die Hauptstadt von Deutschland",
    antworten: ["Paris", "Berlin", "Madrid", "Bonn"],
    richtig: 1
}]



function nextFrage(){
    document.querySelector('article').remove()
    document.querySelector('antworten')

    let article = document.createElement('article')
    let header = document.createElement('header')
    let h1 = document.createElement('h1')

    h1.textContent = Fragen[Fragenindex].frage
    header.append(h1)
    header.classList.add('header')

    article.append(header)
    article.classList.add('article')

    let mainElement = document.querySelector('main')

    mainElement.append(article) 

    let div = document.createElement('div')
    div.classList.add('antworten')

    for (let i = 0; i < 4; i++) {
        let button = document.createElement('button')
        button.textContent = Fragen[Fragenindex].antworten[i]
        button.classList.add('AnButton')
        button.addEventListener('click', () => console.log("Servus "))
        div.append(button)
        
    }
    mainElement.append(div)

    
}