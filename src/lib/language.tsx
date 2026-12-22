import { createContext, useContext } from 'react'

export const Malayalam = createContext(false)

export function useLanguage() {
  const ml = useContext(Malayalam)
  return { ml, t: ml ? translate : (text: string) => text }
}

function translate(text: string): string {
  if (Object.hasOwn(messages, text)) return messages[text]
  const counter = /^Counter (\d+), (.+)$/.exec(text)
  if (counter) return `കൗണ്ടർ ${counter[1]}, ${translate(counter[2])}`
  const stock = /^Only (\d+) left\./.exec(text)
  if (stock) return `${stock[1]} എണ്ണം മാത്രമേയുള്ളൂ. എണ്ണം കുറയ്ക്കുക.`
  const limit = /^The limit is (\d+)/.exec(text)
  if (limit) return `ഒരു ഓർഡറിൽ പരമാവധി ${limit[1]} എണ്ണം. എണ്ണം കുറയ്ക്കുക.`
  const changed = /^Only (\d+) of (.+) left\./.exec(text)
  if (changed) return `${translate(changed[2])} ഇനി ${changed[1]} എണ്ണം മാത്രം. എണ്ണം കുറയ്ക്കുക.`
  const unavailable = /^(.+) is (?:now out of stock|no longer available)\./.exec(text)
  if (unavailable) return `${translate(unavailable[1])} ഇപ്പോൾ ലഭ്യമല്ല. തുടരാൻ നീക്കുക.`
  const quantity = /^Choose a quantity of 1 or more for (.+)\.$/.exec(text)
  if (quantity) return `${translate(quantity[1])} കുറഞ്ഞത് ഒരെണ്ണമെങ്കിലും തിരഞ്ഞെടുക്കുക.`
  const maximum = /^You can order up to (\d+) of (.+) at a time\.$/.exec(text)
  if (maximum) return `${translate(maximum[2])} ഒരു ഓർഡറിൽ പരമാവധി ${maximum[1]} എണ്ണം.`
  const order = /^Order (.+) is already (collected|cancelled) and cannot be cancelled\./.exec(text)
  if (order) return `${order[1]} നേരത്തേ ${order[2] === 'collected' ? 'കൈപ്പറ്റി' : 'റദ്ദാക്കി'}. ഇനി റദ്ദാക്കാനാകില്ല.`
  return text
}

const messages: Record<string, string> = {
  'This temple is not available. Choose another temple.': 'ഈ ക്ഷേത്രം ലഭ്യമല്ല. മറ്റൊരു ക്ഷേത്രം തിരഞ്ഞെടുക്കുക.',
  'This order was already placed with different details.': 'വ്യത്യസ്ത വിവരങ്ങളോടെ ഈ ഓർഡർ നേരത്തേ നൽകിയിട്ടുണ്ട്.',
  'Choose a collection counter at the selected temple.': 'തിരഞ്ഞെടുത്ത ക്ഷേത്രത്തിലെ ഒരു കൗണ്ടർ തിരഞ്ഞെടുക്കുക.',
  'Your cart is empty. Add prasadam before placing an order.': 'ആദ്യം പ്രസാദം കാർട്ടിൽ ചേർക്കുക.',
  'An item appears twice in this order. Please review your cart.': 'ഒരേ പ്രസാദം രണ്ടു തവണ ചേർത്തിട്ടുണ്ട്. കാർട്ട് പരിശോധിക്കുക.',
  'An item in your cart is not offered at this temple. Remove it to continue.': 'ഈ ക്ഷേത്രത്തിൽ ലഭ്യമല്ലാത്ത പ്രസാദം കാർട്ടിൽ നിന്ന് നീക്കുക.',
  'This order could not be found.': 'ഓർഡർ കണ്ടെത്തിയില്ല.',
  'Unknown item': 'അജ്ഞാത ഇനം',
  'Kerala temple pre-orders': 'കേരളത്തിലെ ക്ഷേത്രങ്ങൾ',
  'Choose temple': 'ക്ഷേത്രം തിരഞ്ഞെടുക്കൂ',
  'Aranmula temple courtyard': 'ആറന്മുള ക്ഷേത്രമുറ്റം',
  'Order prasadam': 'പ്രസാദം ബുക്ക് ചെയ്യുക',
  'How to order': 'എങ്ങനെ ബുക്ക് ചെയ്യാം',
  'Counter staff': 'കൗണ്ടർ ജീവനക്കാർ',
  'My cart': 'എന്റെ കാർട്ട്',
  'Your cart': 'നിങ്ങളുടെ കാർട്ട്',
  'Skip to main content': 'പ്രധാന ഭാഗത്തേക്ക് പോകുക',
  'Close menu': 'മെനു അടയ്ക്കുക',
  'Open menu': 'മെനു തുറക്കുക',
  Main: 'പ്രധാന മെനു',
  'Choose your temple': 'ക്ഷേത്രം തിരഞ്ഞെടുക്കൂ',
  'Select the temple where you will collect your order.': 'പ്രസാദം വാങ്ങാൻ പോകുന്ന ക്ഷേത്രം തിരഞ്ഞെടുക്കുക.',
  'Select your prasadam': 'പ്രസാദം തിരഞ്ഞെടുക്കൂ',
  'Browse the offerings or search by name in English or Malayalam.': 'പട്ടിക നോക്കുകയോ മലയാളത്തിലോ ഇംഗ്ലീഷിലോ പേര് തിരയുകയോ ചെയ്യുക.',
  'Add prasadam to your cart': 'പ്രസാദം കാർട്ടിൽ ചേർക്കൂ',
  'Use + or − to change the quantity. Open your cart to review it.': 'എണ്ണം മാറ്റാൻ + അല്ലെങ്കിൽ − അമർത്തുക. കാർട്ട് തുറന്ന് പരിശോധിക്കുക.',
  'Enter collection details and place your order': 'വിവരങ്ങൾ നൽകി ഓർഡർ ഉറപ്പാക്കൂ',
  'Choose a counter and date. Keep your order number for collection.': 'കൗണ്ടറും തീയതിയും തിരഞ്ഞെടുക്കുക. ഓർഡർ നമ്പർ സൂക്ഷിക്കുക.',
  'Your first order in four steps': 'നാല് ഘട്ടങ്ങളിൽ ബുക്ക് ചെയ്യാം',
  'Hide how to order': 'നിർദേശങ്ങൾ മറയ്ക്കുക',
  'Search prasadam': 'പ്രസാദം തിരയുക',
  'English or Malayalam': 'മലയാളം അല്ലെങ്കിൽ ഇംഗ്ലീഷ്',
  'Loading temples…': 'ക്ഷേത്രങ്ങൾ ലഭ്യമാക്കുന്നു…',
  'Loading prasadam': 'പ്രസാദങ്ങൾ ലഭ്യമാക്കുന്നു',
  'No prasadam is available here right now': 'ഇവിടെ ഇപ്പോൾ പ്രസാദം ലഭ്യമല്ല',
  'Please choose another temple.': 'മറ്റൊരു ക്ഷേത്രം തിരഞ്ഞെടുക്കുക.',
  'Show all prasadam': 'എല്ലാ പ്രസാദങ്ങളും കാണുക',
  'Empty cart and change': 'കാർട്ട് ഒഴിച്ച് മാറ്റുക',
  Selected: 'തിരഞ്ഞെടുത്തു',
  'Out of stock': 'സ്റ്റോക്കില്ല',
  'Add to cart': 'കാർട്ടിൽ ചേർക്കുക',
  Unavailable: 'ലഭ്യമല്ല',
  Remove: 'നീക്കുക',
  Total: 'ആകെ',
  'View cart and order': 'കാർട്ട് തുറക്കുക',
  'No payment is taken on this website.': 'ഈ വെബ്‌സൈറ്റിൽ പണം സ്വീകരിക്കുന്നില്ല.',
  'Your cart is empty': 'കാർട്ടിൽ ഒന്നുമില്ല',
  'Choose prasadam': 'പ്രസാദം തിരഞ്ഞെടുക്കുക',
  'The temple for this cart is no longer available': 'തിരഞ്ഞെടുത്ത ക്ഷേത്രം ഇപ്പോൾ ലഭ്യമല്ല',
  'Clear cart': 'കാർട്ട് ഒഴിക്കുക',
  'Loading your cart…': 'കാർട്ട് തുറക്കുന്നു…',
  Prasadam: 'പ്രസാദം',
  'Add more prasadam': 'കൂടുതൽ പ്രസാദം ചേർക്കുക',
  'Devotee details': 'ഭക്തന്റെ വിവരങ്ങൾ',
  'Devotee name': 'ഭക്തന്റെ പേര്',
  'Mobile number': 'മൊബൈൽ നമ്പർ',
  '10 digits. Counter staff use it to find your order.': '10 അക്കങ്ങൾ. ഓർഡർ കണ്ടെത്താൻ കൗണ്ടറിൽ ഈ നമ്പർ ഉപയോഗിക്കും.',
  'Collection details': 'പ്രസാദം വാങ്ങാനുള്ള വിവരങ്ങൾ',
  'Collection counter': 'പ്രസാദം വാങ്ങുന്ന കൗണ്ടർ',
  'Collection date': 'പ്രസാദം വാങ്ങുന്ന തീയതി',
  'Loading counters…': 'കൗണ്ടറുകൾ ലഭ്യമാക്കുന്നു…',
  'Choose a counter': 'കൗണ്ടർ തിരഞ്ഞെടുക്കുക',
  'Place order': 'ഓർഡർ ഉറപ്പാക്കുക',
  'Placing your order…': 'ഓർഡർ രേഖപ്പെടുത്തുന്നു…',
  'Try again': 'വീണ്ടും ശ്രമിക്കുക',
  'Your cart and details are still here.': 'കാർട്ടും നൽകിയ വിവരങ്ങളും ഇവിടെത്തന്നെയുണ്ട്.',
  'Enter the name of the person collecting the prasadam.': 'പ്രസാദം വാങ്ങുന്ന വ്യക്തിയുടെ പേര് നൽകുക.',
  'Enter a 10-digit Indian mobile number, for example 98765 43210.': '10 അക്ക ഇന്ത്യൻ മൊബൈൽ നമ്പർ നൽകുക. ഉദാഹരണം 98765 43210.',
  'Choose the counter where you will collect.': 'പ്രസാദം വാങ്ങുന്ന കൗണ്ടർ തിരഞ്ഞെടുക്കുക.',
  'Choose a collection date.': 'പ്രസാദം വാങ്ങുന്ന തീയതി തിരഞ്ഞെടുക്കുക.',
  'This date has passed. Choose today or a later date.': 'ഈ തീയതി കഴിഞ്ഞു. ഇന്നോ അതിനു ശേഷമോ ഉള്ള തീയതി തിരഞ്ഞെടുക്കുക.',
  'Your order is confirmed': 'ഓർഡർ സ്ഥിരീകരിച്ചു',
  'Order number': 'ഓർഡർ നമ്പർ',
  Temple: 'ക്ഷേത്രം',
  'Your prasadam': 'നിങ്ങളുടെ പ്രസാദം',
  'Total amount': 'ആകെ തുക',
  'No payment has been taken. This page is not a payment receipt.': 'പണം സ്വീകരിച്ചിട്ടില്ല. ഇത് പണമടച്ചതിന്റെ രസീതല്ല.',
  'How to collect': 'പ്രസാദം വാങ്ങുന്ന വിധം',
  'Write down the order number or take a photo of this page.': 'ഓർഡർ നമ്പർ കുറിച്ചുവയ്ക്കുക അല്ലെങ്കിൽ ഈ പേജിന്റെ ഫോട്ടോ എടുക്കുക.',
  'Tell the counter staff your order number or mobile number.': 'കൗണ്ടറിൽ ഓർഡർ നമ്പറോ മൊബൈൽ നമ്പറോ പറയുക.',
  'Order more prasadam': 'വീണ്ടും ബുക്ക് ചെയ്യുക',
  'Counter staff: orders': 'കൗണ്ടർ ഓർഡറുകൾ',
  'Loading orders…': 'ഓർഡറുകൾ ലഭ്യമാക്കുന്നു…',
  'No orders match these filters': 'ഈ വിവരങ്ങൾക്ക് യോജിക്കുന്ന ഓർഡറുകളില്ല',
  'There are no orders yet': 'ഇതുവരെ ഓർഡറുകളില്ല',
  'Check the number and date, or clear the filters to see every order.': 'നമ്പറും തീയതിയും പരിശോധിക്കുക. എല്ലാ ഓർഡറുകൾക്കും ഫിൽട്ടറുകൾ നീക്കുക.',
  'Find orders': 'ഓർഡറുകൾ കണ്ടെത്തുക',
  'All or part of it': 'മുഴുവൻ നമ്പറോ ഒരു ഭാഗമോ',
  Search: 'തിരയുക',
  Status: 'നില',
  'All statuses': 'എല്ലാ നിലകളും',
  'Clear filters': 'ഫിൽട്ടറുകൾ നീക്കുക',
  Orders: 'ഓർഡറുകൾ',
  Order: 'ഓർഡർ',
  Devotee: 'ഭക്തൻ',
  Action: 'നടപടി',
  Confirmed: 'സ്ഥിരീകരിച്ചു',
  Collected: 'കൈപ്പറ്റി',
  Cancelled: 'റദ്ദാക്കി',
  'Cancel order': 'റദ്ദാക്കുക',
  'Keep order': 'നിലനിർത്തുക',
  'Yes, cancel order': 'അതെ, റദ്ദാക്കുക',
  'Cancelling…': 'റദ്ദാക്കുന്നു…',
  'Order pages': 'ഓർഡർ പേജുകൾ',
  Previous: 'മുമ്പത്തെ',
  Next: 'അടുത്തത്',
  'This page does not exist': 'ഈ പേജ് നിലവിലില്ല',
  'The link may be old or mistyped.': 'ലിങ്ക് പഴയതോ തെറ്റായതോ ആകാം.',
  'Go to prasadam list': 'പ്രസാദ പട്ടികയിലേക്ക് പോകുക',
  'We could not reach the prasadam service. Please try again.': 'സേവനം ഇപ്പോൾ ലഭ്യമല്ല. വീണ്ടും ശ്രമിക്കുക.',
  'Something went wrong. Please try again.': 'ഒരു പിശക് സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കുക.',
  'No longer available. Remove it to continue.': 'ഇപ്പോൾ ലഭ്യമല്ല. തുടരാൻ കാർട്ടിൽ നിന്ന് നീക്കുക.',
  'Now out of stock. Remove it to continue.': 'സ്റ്റോക്ക് തീർന്നു. തുടരാൻ കാർട്ടിൽ നിന്ന് നീക്കുക.',
  'Some prasadam in your cart needs attention. Fix the items marked in red first.': 'കാർട്ടിൽ ചുവപ്പിൽ കാണിച്ചിരിക്കുന്നവ ആദ്യം ശരിയാക്കുക.',
  'Sabarimala Sree Dharma Sastha Temple': 'ശബരിമല ശ്രീ ധർമ്മശാസ്താ ക്ഷേത്രം',
  'Ettumanoor Mahadeva Temple': 'ഏറ്റുമാനൂർ മഹാദേവ ക്ഷേത്രം',
  'Vaikom Mahadeva Temple': 'വൈക്കം മഹാദേവ ക്ഷേത്രം',
  'Aranmula Parthasarathy Temple': 'ആറന്മുള പാർഥസാരഥി ക്ഷേത്രം',
  'Chengannur Mahadeva Temple': 'ചെങ്ങന്നൂർ മഹാദേവ ക്ഷേത്രം',
  Pathanamthitta: 'പത്തനംതിട്ട', Kottayam: 'കോട്ടയം', Alappuzha: 'ആലപ്പുഴ',
  Sannidhanam: 'സന്നിധാനം', Pamba: 'പമ്പ',
  'West entrance': 'പടിഞ്ഞാറേ നട', 'East entrance': 'കിഴക്കേ നട',
  'North entrance': 'വടക്കേ നട', 'River side': 'നദിക്കര',
  tin: 'ടിന്നിന്', packet: 'പാക്കറ്റിന്', container: 'പാത്രത്തിന്', jar: 'ജാറിന്', cup: 'കപ്പിന്',
  Aravana: 'അരവണ', Appam: 'അപ്പം', Unniyappam: 'ഉണ്ണിയപ്പം', Palpayasam: 'പാൽപ്പായസം',
  Neypayasam: 'നെയ്പ്പായസം', 'Sharkara Payasam': 'ശർക്കര പായസം', Modakam: 'മോദകം',
  Laddu: 'ലഡ്ഡു', Panchamritham: 'പഞ്ചാമൃതം', Ada: 'അട', 'Aval Nivedyam': 'അവൽ നിവേദ്യം', Thrimadhuram: 'ത്രിമധുരം',
}
