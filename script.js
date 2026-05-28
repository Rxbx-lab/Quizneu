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

    let buttons = []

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

        button.dataset.selected = false

        button.addEventListener('click', () => {

            // Schauen ob Button schon ausgewählt ist und wenn nicht markieren
            if(!ButtonSelected){
                button.style.backgroundColor = "Red"
                ButtonSelected = true
                buttons[i].dataset.selected = true

                if(ButtonSelected){
                    let weiterButton = document.createElement('button')
                    let divweiter = document.createElement('div')
            
                    weiterButton.id = 'button'
                    weiterButton.innerHTML = "Weiter"

                    divweiter.classList.add('divweiter')
            
                    divweiter.append(weiterButton)
                    mainElement.append(divweiter)
                    console.log("weiter")
                }
                
            }else{
                for(let f = 0; f < 4; f++){
                    if(buttons[f].dataset.selected == "true"){
                        buttons[f].dataset.selected = false
                        buttons[f].style.backgroundColor = "rgb(84, 88, 122)"
                    }
                }  
                button.dataset.selected = true
                button.style.backgroundColor = "Red"
            }

        })

        div.append(button)
        buttons.push(button)
    }
    mainElement.append(div)


    
}