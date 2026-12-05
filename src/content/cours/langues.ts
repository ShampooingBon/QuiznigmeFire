import type { Unit } from '../types';
import { vocabLesson as v } from '../builders';

/** Cours de langues. Chaque langue = parcours distinct ; l'anglais britannique et l'anglais américain
 *  ont chacun leurs propres contenus (vocabulaire et phrases) et leur propre progression. */

export const enGB = (): Unit[] => [{ id: 'u1', title: 'Premiers pas', lessons: [
  v('en-gb', 'l1', 'Salutations', [['hello', 'bonjour'], ['goodbye', 'au revoir'], ['please', 's’il vous plaît'], ['thank you', 'merci']], {
    A: [['___, I am Anna.', 'hello', 'Bonjour, je suis Anna.'], ['___ for the tea.', 'thank you', 'Merci pour le thé.']],
    B: [['___, see you tomorrow.', 'goodbye', 'Au revoir, à demain.'], ['Two coffees, ___.', 'please', 'Deux cafés, s’il vous plaît.']] }, 'anglais'),
  v('en-gb', 'l2', 'Les personnes', [['mum', 'maman'], ['dad', 'papa'], ['friend', 'ami'], ['teacher', 'professeur']], {
    A: [['My ___ is kind.', 'teacher', 'Mon professeur est gentil.'], ['This is my ___ Tom.', 'friend', 'Voici mon ami Tom.']],
    B: [['My ___ makes cakes.', 'mum', 'Ma maman fait des gâteaux.'], ['My ___ drives a car.', 'dad', 'Mon papa conduit une voiture.']] }, 'anglais'),
  v('en-gb', 'l3', 'À la britannique', [['flat', 'appartement'], ['lift', 'ascenseur'], ['biscuit', 'biscuit'], ['holiday', 'vacances', 'au singulier']], {
    A: [['We live in a small ___.', 'flat', 'Nous habitons dans un petit appartement.'], ['Take the ___ to the third floor.', 'lift', 'Prends l’ascenseur jusqu’au troisième étage.']],
    B: [['I eat a ___ with my tea.', 'biscuit', 'Je mange un biscuit avec mon thé.'], ['I am on ___ in Spain.', 'holiday', 'Je suis en vacances en Espagne.']] }, 'anglais britannique'),
] }];

export const enUS = (): Unit[] => [{ id: 'u1', title: 'Premiers pas', lessons: [
  v('en-us', 'l1', 'Salutations', [['hello', 'bonjour'], ['goodbye', 'au revoir'], ['please', 's’il vous plaît'], ['thank you', 'merci']], {
    A: [['___, I am Anna.', 'hello', 'Bonjour, je suis Anna.'], ['___ for the tea.', 'thank you', 'Merci pour le thé.']],
    B: [['___, see you tomorrow.', 'goodbye', 'Au revoir, à demain.'], ['Two coffees, ___.', 'please', 'Deux cafés, s’il vous plaît.']] }, 'anglais'),
  v('en-us', 'l2', 'Les personnes', [['mom', 'maman'], ['dad', 'papa'], ['friend', 'ami'], ['teacher', 'professeur']], {
    A: [['My ___ is kind.', 'teacher', 'Mon professeur est gentil.'], ['This is my ___ Tom.', 'friend', 'Voici mon ami Tom.']],
    B: [['My ___ makes cakes.', 'mom', 'Ma maman fait des gâteaux.'], ['My ___ drives a car.', 'dad', 'Mon papa conduit une voiture.']] }, 'anglais'),
  v('en-us', 'l3', 'À l’américaine', [['apartment', 'appartement'], ['elevator', 'ascenseur'], ['cookie', 'biscuit'], ['vacation', 'vacances', 'au singulier']], {
    A: [['We live in a small ___.', 'apartment', 'Nous habitons dans un petit appartement.'], ['Take the ___ to the third floor.', 'elevator', 'Prends l’ascenseur jusqu’au troisième étage.']],
    B: [['I eat a ___ with my milk.', 'cookie', 'Je mange un biscuit avec mon lait.'], ['I am on ___ in Florida.', 'vacation', 'Je suis en vacances en Floride.']] }, 'anglais américain'),
] }];

export const de = (): Unit[] => [{ id: 'u1', title: 'Erste Schritte', lessons: [
  v('de', 'l1', 'Begrüßung', [['Hallo', 'bonjour'], ['Tschüss', 'au revoir'], ['bitte', 's’il vous plaît'], ['danke', 'merci']], {
    A: [['___, ich bin Anna.', 'Hallo', 'Bonjour, je suis Anna.'], ['___ für den Tee.', 'danke', 'Merci pour le thé.']],
    B: [['___, bis morgen!', 'Tschüss', 'Au revoir, à demain !'], ['Zwei Kaffee, ___.', 'bitte', 'Deux cafés, s’il vous plaît.']] }, 'allemand'),
  v('de', 'l2', 'Personen', [['Mutter', 'mère', 'die Mutter'], ['Vater', 'père', 'der Vater'], ['Freund', 'ami', 'der Freund'], ['Lehrer', 'professeur', 'der Lehrer']], {
    A: [['Meine ___ ist nett.', 'Mutter', 'Ma mère est gentille.'], ['Das ist mein ___ Tom.', 'Freund', 'Voici mon ami Tom.']],
    B: [['Mein ___ fährt Auto.', 'Vater', 'Mon père conduit une voiture.'], ['Der ___ erklärt die Aufgabe.', 'Lehrer', 'Le professeur explique l’exercice.']] }, 'allemand'),
  v('de', 'l3', 'Zahlen', [['eins', 'un'], ['zwei', 'deux'], ['drei', 'trois'], ['vier', 'quatre']], {
    A: [['Ich habe ___ Katzen.', 'zwei', 'J’ai deux chats.'], ['Es ist ___ Uhr.', 'drei', 'Il est trois heures.']],
    B: [['Wir sind ___ Personen.', 'vier', 'Nous sommes quatre personnes.'], ['Drei plus ___ ist vier.', 'eins', 'Trois plus un font quatre.']] }, 'allemand'),
] }];

export const es = (): Unit[] => [{ id: 'u1', title: 'Primeros pasos', lessons: [
  v('es', 'l1', 'Saludos', [['hola', 'bonjour'], ['adiós', 'au revoir'], ['por favor', 's’il vous plaît'], ['gracias', 'merci']], {
    A: [['___, soy Ana.', 'hola', 'Bonjour, je suis Ana.'], ['___ por el té.', 'gracias', 'Merci pour le thé.']],
    B: [['___, hasta mañana.', 'adiós', 'Au revoir, à demain.'], ['Dos cafés, ___.', 'por favor', 'Deux cafés, s’il vous plaît.']] }, 'espagnol'),
  v('es', 'l2', 'Personas', [['madre', 'mère'], ['padre', 'père'], ['amigo', 'ami'], ['profesor', 'professeur']], {
    A: [['Mi ___ es amable.', 'madre', 'Ma mère est gentille.'], ['Este es mi ___ Tomás.', 'amigo', 'Voici mon ami Tomás.']],
    B: [['Mi ___ conduce un coche.', 'padre', 'Mon père conduit une voiture.'], ['El ___ explica la lección.', 'profesor', 'Le professeur explique la leçon.']] }, 'espagnol'),
  v('es', 'l3', 'Números', [['uno', 'un'], ['dos', 'deux'], ['tres', 'trois'], ['cuatro', 'quatre']], {
    A: [['Tengo ___ gatos.', 'dos', 'J’ai deux chats.'], ['Son las ___.', 'tres', 'Il est trois heures.']],
    B: [['Un coche tiene ___ ruedas.', 'cuatro', 'Une voiture a quatre roues.'], ['Tres más ___ son cuatro.', 'uno', 'Trois plus un font quatre.']] }, 'espagnol'),
] }];

export const it = (): Unit[] => [{ id: 'u1', title: 'Primi passi', lessons: [
  v('it', 'l1', 'Saluti', [['ciao', 'salut'], ['arrivederci', 'au revoir'], ['per favore', 's’il vous plaît'], ['grazie', 'merci']], {
    A: [['___, sono Anna.', 'ciao', 'Salut, je suis Anna.'], ['___ per il tè.', 'grazie', 'Merci pour le thé.']],
    B: [['___, a domani.', 'arrivederci', 'Au revoir, à demain.'], ['Due caffè, ___.', 'per favore', 'Deux cafés, s’il vous plaît.']] }, 'italien'),
  v('it', 'l2', 'Persone', [['madre', 'mère'], ['padre', 'père'], ['amico', 'ami'], ['insegnante', 'professeur']], {
    A: [['Mia ___ è gentile.', 'madre', 'Ma mère est gentille.'], ['Questo è il mio ___ Tommaso.', 'amico', 'Voici mon ami Tommaso.']],
    B: [['Mio ___ guida la macchina.', 'padre', 'Mon père conduit la voiture.'], ['Il mio ___ è molto bravo.', 'insegnante', 'Mon professeur est très bon.']] }, 'italien'),
  v('it', 'l3', 'Numeri', [['uno', 'un'], ['due', 'deux'], ['tre', 'trois'], ['quattro', 'quatre']], {
    A: [['Ho ___ gatti.', 'due', 'J’ai deux chats.'], ['Sono le ___.', 'tre', 'Il est trois heures.']],
    B: [['Un’auto ha ___ ruote.', 'quattro', 'Une voiture a quatre roues.'], ['Tre più ___ fa quattro.', 'uno', 'Trois plus un font quatre.']] }, 'italien'),
] }];

export const el = (): Unit[] => [{ id: 'u1', title: 'Πρώτα βήματα', lessons: [
  v('el', 'l1', 'Χαιρετισμοί', [['γεια σου', 'salut', 'yia sou'], ['αντίο', 'au revoir', 'andío'], ['παρακαλώ', 's’il vous plaît', 'parakaló'], ['ευχαριστώ', 'merci', 'efcharistó']], {
    A: [['___, είμαι η Άννα.', 'γεια σου', 'Salut, je suis Anna.'], ['___ για το τσάι.', 'ευχαριστώ', 'Merci pour le thé.']],
    B: [['___, τα λέμε αύριο.', 'αντίο', 'Au revoir, à demain.'], ['Δύο καφέδες, ___.', 'παρακαλώ', 'Deux cafés, s’il vous plaît.']] }, 'grec'),
  v('el', 'l2', 'Οι άνθρωποι', [['μητέρα', 'mère', 'mitéra'], ['πατέρας', 'père', 'patéras'], ['φίλος', 'ami', 'fílos'], ['δάσκαλος', 'professeur', 'dáskalos']], {
    A: [['Η ___ μου είναι ευγενική.', 'μητέρα', 'Ma mère est gentille.'], ['Αυτός είναι ο ___ μου ο Τόμας.', 'φίλος', 'Voici mon ami Tomas.']],
    B: [['Ο ___ μου οδηγεί αυτοκίνητο.', 'πατέρας', 'Mon père conduit une voiture.'], ['Ο ___ εξηγεί το μάθημα.', 'δάσκαλος', 'Le professeur explique la leçon.']] }, 'grec'),
  v('el', 'l3', 'Αριθμοί', [['ένα', 'un', 'éna'], ['δύο', 'deux', 'dío'], ['τρία', 'trois', 'tría'], ['τέσσερα', 'quatre', 'téssera']], {
    A: [['Ένα, δύο, ___, τέσσερα.', 'τρία', 'Un, deux, trois, quatre.'], ['Ένα και ένα κάνουν ___.', 'δύο', 'Un et un font deux.']],
    B: [['Δύο και δύο κάνουν ___.', 'τέσσερα', 'Deux et deux font quatre.'], ['Τρία μείον δύο κάνει ___.', 'ένα', 'Trois moins deux font un.']] }, 'grec'),
] }];

export const ru = (): Unit[] => [{ id: 'u1', title: 'Первые шаги', lessons: [
  v('ru', 'l1', 'Приветствия', [['привет', 'salut', 'privet'], ['до свидания', 'au revoir', 'do svidaniya'], ['пожалуйста', 's’il vous plaît', 'pojalouïsta'], ['спасибо', 'merci', 'spassiba']], {
    A: [['___, я Анна.', 'привет', 'Salut, je suis Anna.'], ['___ за чай.', 'спасибо', 'Merci pour le thé.']],
    B: [['___, вот ваш чай.', 'пожалуйста', 'Je vous en prie, voici votre thé.'], ['Мы говорим друг другу «___».', 'до свидания', 'Nous nous disons « au revoir ».']] }, 'russe'),
  v('ru', 'l2', 'Люди', [['мама', 'maman', 'mama'], ['папа', 'papa', 'papa'], ['друг', 'ami', 'drouk'], ['учитель', 'professeur', 'outchitel']], {
    A: [['Моя ___ добрая.', 'мама', 'Ma maman est gentille.'], ['Это мой ___ Том.', 'друг', 'Voici mon ami Tom.']],
    B: [['Мой ___ водит машину.', 'папа', 'Mon papa conduit une voiture.'], ['___ объясняет урок.', 'учитель', 'Le professeur explique la leçon.']] }, 'russe'),
  v('ru', 'l3', 'Числа', [['один', 'un', 'odine'], ['два', 'deux', 'dva'], ['три', 'trois', 'tri'], ['четыре', 'quatre', 'tchetyré']], {
    A: [['Один, два, ___, четыре.', 'три', 'Un, deux, trois, quatre.'], ['Один и один — это ___.', 'два', 'Un et un font deux.']],
    B: [['Два и два — это ___.', 'четыре', 'Deux et deux font quatre.'], ['Три минус два — это ___.', 'один', 'Trois moins deux font un.']] }, 'russe'),
] }];
