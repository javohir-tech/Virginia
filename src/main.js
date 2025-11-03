import { createApp } from 'vue'
import App from './App.vue'
import { router } from './Routes/router'

//Components
import Input from './components/Input.vue'
import MyButton from './components/MyButton.vue'

const app =createApp(App)

app.use(router)

app.component('Input' , Input)
app.component('MyButton', MyButton)

app.mount('#app')
