// localStorage.setItem('name', 'Tyler');
// const key = 'user input'
// const span = document.querySelector('span')
// const userInput = document.querySelector('#input')
// const button = document.querySelector('button')

// button.addEventListener('click', () => {
//     localStorage.setItem(key, userInput.value)
// })

// const storedValue = localStorage.getItem(key) || 'Welcome'
// span.textContent = storedValue


const key = 'user'
const welcome = document.querySelector('#welcome')
const firstInput = document.querySelector('#first')
const lastInput = document.querySelector('#last')
const saveButton = document.querySelector('#save-button')
const deleteButton = document.querySelector('#delete-button')

saveButton.addEventListener('click', () => {
    const first = firstInput.value
    const last = lastInput.value

    const user = { first, last }
    localStorage.setItem(key, JSON.stringify(user))
})

deleteButton.addEventListener('click', () => {
    localStorage.removeItem(key)
    welcome.textContent = 'Welcome'
})

const data = localStorage.getItem(key)
try {
    const { first, last } = JSON.parse(data)
    welcome.textContent = `Welcome back, ${first} ${last}!`
}
catch {
    welcome.textContent = 'Welcome'
}
