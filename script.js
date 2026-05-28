let Fragenindex = 0
const Fragen = [{
    frage: "Was ist die Hauptstadt von Deutschland",
    antworten: ["Paris", "Berlin", "Madrid", "Bonn"],
    richtig: 1
}]


function nextFrage(){
    // Seite frei machen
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

    let ButtonSelected = false

    // Antwortbuttons erstellen
    for (let i = 0; i < 4; i++) {
        let button = document.createElement('button')

        button.textContent = Fragen[Fragenindex].antworten[i]
        button.classList.add('AnButton')

        // Schauen welche antwort richtig ist
        if(i === Fragen[Fragenindex].richtig){
            button.dataset.correct = true
        }else{
            button.dataset.correct = false
        }

        button.addEventListener('click', () => {

            // Schauen ob Button schon ausgewählt ist
            if(!ButtonSelected){
                button.style.backgroundColor = "Red"
                ButtonSelected = true
                console.log(button.dataset.correct)
            }

        })

        div.append(button)
        
    }
    mainElement.append(div)

    
}