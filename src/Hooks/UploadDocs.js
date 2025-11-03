import { db } from "@/Firebase/config";
import { addDoc, collection, updateDoc } from "firebase/firestore";
import { ref } from "vue"
import medicines from '@/Data/medicines.json'

export function uploadDocs(collectionName) {

    const loading = ref(false)
    const err = ref(null);
    const data = ref([])

    async function upload() {
        try {
            const promises = medicines.map(async (medicine) => {
                const docRef = await addDoc(collection(db , collectionName), medicine)

                await updateDoc(docRef, {
                    id: docRef.id
                })

                console.log(`${medicine.name} qo'shildi`)
            })

            Promise.all(promises).then(res=>{
                console.log('hammasi yuklandi')
            })
        } catch (error) {
            console.log(error)
        }
    }

    return {
        loading,
        err,
        data,
        upload
    }
}