let Fragenindex = 0
let Punkte = 0
let Fragen = [] 

// 1. Fragen asynchron aus dem Internet laden
async function ladeFrage(){
    const url = "https://opentdb.com/api.php?amount=10&type=multiple" 
    
    try {
        let response = await fetch(url)
        let data = await response.json()
        
        Fragen = data.results.map(item => {
            let alleAntworten = [...item.incorrect_answers]
            
            let zufallsIndex = Math.floor(Math.random() * 4)
            alleAntworten.splice(zufallsIndex, 0, item.correct_answer)

            return {
                frage: item.question,
                antworten: alleAntworten,
                richtig: zufallsIndex
            }
        })
    } catch(error) {
        console.error("Fehler beim laden der Fragen", error)
    }
}

// 2. Die Quiz-Logik
function nextFrage(){

    // Seite frei machen
    let altesArticle = document.querySelector('article')
    let alteAntworten = document.querySelector('.antworten')
    let AButton = document.querySelector('.divweiter')

    if(altesArticle) altesArticle.remove()
    if(AButton) AButton.remove()
    if(alteAntworten) alteAntworten.remove()

    // neue Elemente erstellen
    let article = document.createElement('article')
    let header = document.createElement('header')
    let h1 = document.createElement('h1')

    let mainElement = document.querySelector('main')

    // Schauen ob Quiz zuende ist
    if(Fragenindex >= Fragen.length){
        h1.innerHTML = " Glückwunsch deine Punktzahl lautet " + Punkte + "/10" 
        header.append(h1) 
        header.classList.add('header')
        
        article.append(header)
        article.classList.add('article')
        
        // Damit das CSS greift, hängen wir es vor dem Footer ein
        let footer = document.querySelector('.footer')
        mainElement.insertBefore(article, footer)
        return
    }

    h1.innerHTML = Fragen[Fragenindex].frage
    header.append(h1)
    header.classList.add('header')

    article.append(header)
    article.classList.add('article')

    // Vor dem Footer einfügen
    let footer = document.querySelector('.footer')
    mainElement.insertBefore(article, footer)

    let div = document.createElement('div')
    div.classList.add('antworten')

    let ButtonSelected = false
    let buttons = []

    // Antwortbuttons erstellen
    for (let i = 0; i < 4; i++) {
        let button = document.createElement('button')

        button.innerHTML = Fragen[Fragenindex].antworten[i]
        button.classList.add('AnButton')

        if(i === Fragen[Fragenindex].richtig){
            button.dataset.correct = true
        }else{
            button.dataset.correct = false
        }

        button.dataset.selected = false

        button.addEventListener('click', () => {

            if(!ButtonSelected){
                button.style.backgroundColor = "rgb(212, 154, 0)"
                ButtonSelected = true
                buttons[i].dataset.selected = true

                if(ButtonSelected){
                    let weiterButton = document.createElement('button')
                    let divweiter = document.createElement('div')
            
                    weiterButton.id = 'weiter-button' // ID geändert, um Konflikte zu vermeiden
                    weiterButton.innerHTML = "Weiter"
                    weiterButton.classList.add('start-button')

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
                                if(ausButton) {
                                    ausButton.style.backgroundColor = "Green"
                                }
                            }
                        }
                        
                        weiterButton.textContent = "3"
                        setTimeout(() => {weiterButton.textContent = "2"}, 1000)
                        setTimeout(() => {weiterButton.textContent = "1"}, 2000)  
                        setTimeout(() =>{
                            Fragenindex++
                            nextFrage()
                        }, 3000)

                    })

                    divweiter.classList.add('divweiter')
                    divweiter.append(weiterButton)
                    
                    // Auch den Weiter-Button vor dem Footer platzieren
                    mainElement.insertBefore(divweiter, footer)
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
    // Antworten-Div vor dem Footer einfügen
    mainElement.insertBefore(div, footer)
}

// 3. Start-Button Event-Listener aktivieren
const startButton = document.querySelector('#start-button')

startButton.addEventListener('click', async () => {
    startButton.innerHTML = "Lädt..."
    startButton.disabled = true

    // Holt die Fragen und wartet aktiv, bis sie da sind
    await ladeFrage() 

    // Startet das Quiz und löscht den Start-Bildschirm
    nextFrage() 
})