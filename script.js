let Fragenindex = 0
let Punkte = 0
const Fragen = [{
        frage: "Was ist die Hauptstadt von Deutschland",
        antworten: ["München", "Berlin", "Madrid", "Bonn"],
        richtig: 1
    },
    {
        frage: "Was ist die Hauptstadt von Frankreich",
        antworten: ["Lyon", "Berlin", "Madrid", "Paris"],
        richtig: 3       
    }
]


function nextFrage(){


    // Seite frei machen
    document.querySelector('article').remove()
    let alteAntworten = document.querySelector('.antworten')
    let AButton = document.querySelector('.divweiter')

    if(AButton){
        AButton.remove()
    }

    if(alteAntworten){
        alteAntworten.remove()
    }

    // neue Elemente erstellen
    let article = document.createElement('article')
    let header = document.createElement('header')
    let h1 = document.createElement('h1')

    let mainElement = document.querySelector('main')

    //Schauen ob Quiz zuende ist
    if(Fragenindex >= Fragen.length){
        h1.innerHTML = " Glückwunsch deine Punktzahl lautet " + Punkte 
        header.append(h1) 
        header.classList.add('header')
        
        article.append(header)
        article.classList.add('article')
        
        mainElement.append(article)
        return
    }

    h1.textContent = Fragen[Fragenindex].frage
    header.append(h1)
    header.classList.add('header')

    article.append(header)
    article.classList.add('article')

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
                button.style.backgroundColor = "rgb(212, 154, 0)"
                ButtonSelected = true
                buttons[i].dataset.selected = true

                if(ButtonSelected){
                    let weiterButton = document.createElement('button')
                    let divweiter = document.createElement('div')
            
                    weiterButton.id = 'button'
                    weiterButton.innerHTML = "Weiter"

                    weiterButton.addEventListener('click', () => {
                        weiterButton.disabled = true

                        for (let j = 0; j < 4; j++) {
                            buttons[j].disabled = true
                            if(buttons[j].dataset.correct == "true" && buttons[j].dataset.selected == "true"){
                                Punkte++
                                buttons[j].style.backgroundColor ="Green" 

                            }else if(buttons[j].dataset.selected == "true" && buttons[j].dataset.correct == "false"){

                                buttons[j].style.backgroundColor = "Red"
                                let ausButton = buttons.find(b => b.dataset.correct === "true")
                                ausButton.style.backgroundColor = "Green"
                            }
                                
                        }
                        weiterButton.textContent = "3"
                        setTimeout(() => {weiterButton.textContent = "2"}, 1000)
                        setTimeout(() => {weiterButton.textContent = "1"}, 2000)  
                        setTimeout(() =>{
                            Fragenindex++
                            nextFrage()
                            return
                        }, 3000)

                    })

                    divweiter.classList.add('divweiter')
            
                    divweiter.append(weiterButton)
                    mainElement.append(divweiter)
                    
                }
                
            }else{
                for(let f = 0; f < 4; f++){
                    if(buttons[f].dataset.selected == "true"){
                        buttons[f].dataset.selected = false
                        buttons[f].style.backgroundColor = "rgb(84, 88, 122)"
                    }
                }  
                button.dataset.selected = true
                button.style.backgroundColor = "rgb(212, 154, 0)"
            }

        })

        div.append(button)
        buttons.push(button)
    }
    mainElement.append(div)


    
}