

import { createApp } from 'vue'
import App from './App.vue'
import { router } from './Routes/router'

//Components
import Input from './components/Input.vue'

 const app =createApp(App)

app.use(router)

app.component('Input' , Input)

app.mount('#app')
