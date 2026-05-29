let Fragenindex = 0
let Punkte = 0
const Fragen = [
    {
        frage: "Welches Element hat die höchste Dichte aller stabilen Elemente im Periodensystem?",
        antworten: ["Gold", "Blei", "Osmium", "Platin"],
        richtig: 2 // Osmium
    },
    {
        frage: "In welchem Jahr begann die Französische Revolution mit dem Sturm auf die Bastille?",
        antworten: ["1789", "1793", "1804", "1776"],
        richtig: 0 // 1789
    },
    {
        frage: "Welches ist das flächenmäßig kleinste Land Afrikas?",
        antworten: ["Gambia", "Seychellen", "Kap Verde", "Mauritius"],
        richtig: 1 // Seychellen
    },
    {
        frage: "Wie viele Herzen hat ein Oktopus?",
        antworten: ["Eins", "Zwei", "Drei", "Vier"],
        richtig: 2 // Drei
    },
    {
        frage: "Wer gilt als der Erfinder der Programmiersprache 'Python'?",
        antworten: ["Dennis Ritchie", "Guido van Rossum", "Linus Torvalds", "Bjarne Stroustrup"],
        richtig: 1 // Guido van Rossum
    },
    {
        frage: "Welcher berühmte Maler erschuf das Kunstwerk 'Die Beständigkeit der Erinnerung' (mit den schmelzenden Uhren)?",
        antworten: ["Pablo Picasso", "Vincent van Gogh", "Salvador Dalí", "Claude Monet"],
        richtig: 2 // Salvador Dalí
    },
    {
        frage: "Welches Phänomen beschreibt die scheinbare Frequenzänderung einer Welle, wenn sich Quelle oder Beobachter bewegen?",
        antworten: ["Doppler-Effekt", "Photoelektrischer Effekt", "Casimir-Effekt", "Tyndall-Effekt"],
        richtig: 0 // Doppler-Effekt
    },
    {
        frage: "Welcher Tiefseegraben gilt als die tiefste bekannte Stelle der Weltmeere?",
        antworten: ["Puerto-Rico-Graben", "Marianengraben", "Tongagraben", "Sundagraben"],
        richtig: 1 // Marianengraben
    },
    {
        frage: "Welches Land schenkte den USA im Jahr 1886 die weltberühmte Freiheitsstatue?",
        antworten: ["Großbritannien", "Spanien", "Frankreich", "Deutschland"],
        richtig: 2 // Frankreich
    },
    {
        frage: "Aus welcher Sprache stammt das Wort 'Roboter' ursprünglich ab (abgeleitet von 'robota' für Frohndienst)?",
        antworten: ["Tschechisch", "Russisch", "Latein", "Griechisch"],
        richtig: 0 // Tschechisch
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
        h1.innerHTML = " Glückwunsch deine Punktzahl lautet " + Punkte + "/10" 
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
                    // WeiterButton erstellen
                    let weiterButton = document.createElement('button')
                    let divweiter = document.createElement('div')
            
                    weiterButton.id = 'button'
                    weiterButton.innerHTML = "Weiter"

                    weiterButton.addEventListener('click', () => {
                        weiterButton.disabled = true

                        for (let j = 0; j < 4; j++) {

                            buttons[j].disabled = true
                            
                            // Schauen ob antwort richtig ist  
                            if(buttons[j].dataset.correct == "true" && buttons[j].dataset.selected == "true"){
                                Punkte++
                                buttons[j].style.backgroundColor ="Green"

                                // Wenn Antwort falsch ist
                            }else if(buttons[j].dataset.selected == "true" && buttons[j].dataset.correct == "false"){

                                buttons[j].style.backgroundColor = "Red"
                                let ausButton = buttons.find(b => b.dataset.correct === "true")
                                ausButton.style.backgroundColor = "Green"
                            }
                                
                        }
                        // Timer nach 3s gehts weiter  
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
                
            //Wenn schon einer ausgewählt ist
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