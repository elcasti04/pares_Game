const contenedor = document.getElementById('contenedor')
const contador = document.getElementById('contador')

const emojis = [
    '💜','💜',
    '😊','😊',
    '❌','❌',
    '🍎','🍎',
    '😆','😆',
    '😍','😍',
    '🤑','🤑',
    '🥶','🥶',
    '🤮','🤮',
    '🤐','🤐',
    '😡','😡',
    '😉','😉',
    '👹','👹',
    '⚽','⚽',
    '😂','😂'
]

const newNumbers = emojis.sort(() => Math.random() - 0.5)

console.log(newNumbers)

    let casilla1 = null
    let casilla2 = null
    let parejas = 0

    contador.innerText = parejas

function tablero(emojis) { 
    for(let i = 0; i < emojis.length; i++){
        const div = document.createElement('div') 
        div.addEventListener('click', () => {

            if(div.classList.contains('descubierta')){
                return
            }

            div.innerText = div.dataset.numero

            div.classList.add('descubierta')

            if(casilla1 === null){
                casilla1 = div
            }else{
                casilla2 = div
            }

            if(casilla2 !== null){
                if(casilla1.dataset.numero === casilla2.dataset.numero){
                    parejas ++
                    contador.innerText = parejas
                    if(parejas === 15){
                        const h1 = document.createElement('h1')
                        h1.innerText = 'GANASTE'
                        contenedor.appendChild(h1)
                        setTimeout(() => {
                            reiniciarJuego()
                        }, 1500)
                    }
                console.log('encontraste un par')
                    casilla1 = null
                    casilla2 = null
            }else{
                setTimeout(() => {
                    casilla1.innerText = '?'
                    casilla2.innerText = '?'

                    casilla1.classList.remove('descubierta')
                    casilla2.classList.remove('descubierta')

                    casilla1 = null
                    casilla2 = null
                }, 300)
            }   
            }
            })  
        div.dataset.numero = emojis[i]
        div.innerText = '?'
        contenedor.appendChild(div)
        div.classList.add('casilla')
    }
    

}
tablero(newNumbers)

function reiniciarJuego() {
    parejas = 0
    contador.innerText = parejas

    casilla1 = null
    casilla2 = null

    contenedor.innerHTML = ''

    const nuevosNumeros = [...emojis].sort(() => Math.random() - 0.5)

    tablero(nuevosNumeros)
}