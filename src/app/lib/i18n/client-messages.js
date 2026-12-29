import { getMessages } from "next-intl/server";

// Texts sent to the browser. The Landing pages are written entirely on the server:
// without them every page of the site is 60 KB lighter.
export async function getClientMessages() {
  const messages = { ...(await getMessages()) };
  delete messages.Landing;
  return messages;
}
