import {create} from "zustand"

const usePhoneBookStorage = create((set)=>({
    phoneBook: [],
    filter: "",
    addContact:(name, phone) => set((state)=>({phoneBook:[...state.phoneBook, {id:Date.now(), name, phone}]})),
    deleteContact: (id) =>
    set((state) => ({
      phoneBook: state.phoneBook.filter((contact) => contact.id !== id),
    })),
    setFilter: (text) => set({ filter: text }),
}))

export default usePhoneBookStorage
