import { createSenacChat } from "senac-chat";

const chat = createSenacChat({
  url: import.meta.env.VITE_SUPABASE_URL,
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
});

// First visit: register with phone as public ID
const me = await chat.register({
  phone: "51995787184",
  displayName: "Ana",
  appName: "AnaChat", // optional: name of this student's PWA
});
localStorage.setItem("senac-phone", me.phone);

// Next visits: restore session
// await chat.identify(localStorage.getItem("senac-phone")!);

const contacts = await chat.listContacts();
console.log(contacts);

await chat.sendMessage({
  to: "11999990000", // classmate phone
  text: "Hello from my PWA!",
});

const thread = await chat.getHistory({ with: "11988880000" });

const unsubscribe = chat.onMessage((message) => {
  // Only messages where to_phone === my phone
  console.log(message.from_phone, message.text);
});

unsubscribe();