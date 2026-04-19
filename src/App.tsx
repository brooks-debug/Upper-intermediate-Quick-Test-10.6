import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Upper Intermediate';
const TEST_UNIT = '10';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: '1. I’d rather not ________ my alarm clock – it makes such an awful noise!', options: ['setting', 'to set', 'set'], correct: 2, explanation: '“Set” is correct because “would rather” is followed by the base form of the verb. “To set” sounds possible in other structures, but not after “I’d rather not”.' },
        { id: 'g2', text: '2. Our music teacher used ________ us play the same music over and over again.', options: ['make', 'making', 'to make'], correct: 0, explanation: '“Make” is correct because the pattern is “make someone do something”. “To make” would be wrong after “used” in this structure.' },
        { id: 'g3', text: '3. I’ll never forget ________ your face when you heard you’d won the lottery!', options: ['seeing', 'to see', 'see'], correct: 0, explanation: '“Seeing” is correct because “forget” takes the -ing form when you are talking about a memory of something that happened. “To see” would suggest something that still needed to happen.' },
        { id: 'g4', text: '4. I know you’re very tired, but please try ________ for a few more minutes.', options: ['concentrate', 'to concentrate', 'concentrating'], correct: 1, explanation: '“To concentrate” is correct because “try to do” means make an effort. “Try doing” is usually used more for testing a possible solution.' },
        { id: 'g5', text: '5. My new job involves ________ people with their sleep problems.', options: ['to help', 'help', 'helping'], correct: 2, explanation: '“Helping” is correct because “involve” is followed by an -ing form. “To help” does not fit the verb pattern here.' },
        { id: 'g6', text: '6. I ________ play computer games every day, but now I only play them at weekends.', options: ['am used to', 'used to', 'got used to'], correct: 1, explanation: '“Used to” is correct because it describes a past habit that is no longer true. “Am used to” means being accustomed to something, which is a different meaning.' },
        { id: 'g7', text: '7. Remember ________ the theatre today and see if there are any tickets left for that concert.', options: ['to ring', 'ring', 'ringing'], correct: 0, explanation: '“To ring” is correct because “remember to do” refers to an action you must not forget in the future. “Remember ringing” would refer to recalling a past action instead.' },
        { id: 'g8', text: '8. Your bedroom needs ________. It’s in a terrible mess!', options: ['tidy', 'to tidy', 'tidying'], correct: 2, explanation: '“Tidying” is correct because “needs tidying” is the natural structure here. “To tidy” is not the form this test is targeting.' },
        { id: 'g9', text: '9. Vicky can’t help ________ when she hears romantic classical music.', options: ['to cry', 'cry', 'crying'], correct: 2, explanation: '“Crying” is correct because the expression is “can’t help doing something”. “To cry” does not work in that fixed pattern.' },
        { id: 'g10', text: '10. I ________ oversleep but I did this morning.', options: ['’m not used to', 'don’t usually', 'didn’t use to'], correct: 1, explanation: '“Don’t usually” is correct because the speaker is talking about what normally happens now. “Didn’t use to” would focus on a past habit, which does not match the contrast with “this morning” so well.' },
        { id: 'g11', text: '11. Try ________ your laptop off and then on again. That might fix the problem.', options: ['turn', 'to turn', 'turning'], correct: 2, explanation: '“Turning” is correct because “try doing” suggests testing a possible solution. “Try to turn” would mean making an effort, which is not quite the idea here.' },
        { id: 'g12', text: '12. These new blankets are heavier than a duvet, but you’ll soon ________ them.', options: ['get used', 'get used to', 'used to'], correct: 1, explanation: '“Get used to” is correct because it means become accustomed to something. “Get used” is incomplete because it needs “to”.' },
        { id: 'g13', text: '13. Please don’t make me ________ to that song again!', options: ['listening', 'listen', 'to listen'], correct: 1, explanation: '“Listen” is correct because after “make someone” we use the base verb. “To listen” is a very common mistake in this structure.' },
        { id: 'g14', text: '14. I watch a lot of foreign films so I ________ reading subtitles.', options: ['used to', 'get used', '’m used to'], correct: 2, explanation: '“’m used to” is correct because it means I am accustomed to reading subtitles now. “Used to” would describe a past habit instead.' },
        { id: 'g15', text: '15. Chloe ________ be good at singing, but now she sings really well and is in the choir.', options: ['wasn’t used to', 'didn’t use to', '’s used to'], correct: 1, explanation: '“Didn’t use to” is correct because it contrasts a past situation with the present. “Wasn’t used to” would mean she was not accustomed to singing, which changes the meaning.' },
        { id: 'g16', text: '16. We managed ________ the whole house before my parents arrived home.', options: ['to clean', 'clean', 'cleaning'], correct: 0, explanation: '“To clean” is correct because “manage” is followed by the infinitive. “Cleaning” does not fit after this verb.' },
        { id: 'g17', text: '17. Apparently, when I was very young, I ________ sometimes fall asleep during dinner.', options: ['would', 'use to', 'was used to'], correct: 0, explanation: '“Would” is correct because it describes a repeated action in the past. “Use to” is not the correct form here, and “was used to” has a different meaning.' },
        { id: 'g18', text: '18. We can’t get used ________ asleep when it’s light. It never gets dark in Alaska in the summer!', options: ['fall', 'to falling', 'to fall'], correct: 1, explanation: '“To falling” is correct because after “get used to”, “to” is a preposition and must be followed by an -ing form. “To fall” looks tempting, but here it is the wrong pattern.' },
        { id: 'g19', text: '19. Mathias decided ________ more and to try to get into the orchestra.', options: ['practise', 'practising', 'to practise'], correct: 2, explanation: '“To practise” is correct because it matches the parallel structure with “to try”. “Practising” would break that balanced pattern.' },
        { id: 'g20', text: '20. After a month in Australia, I’ve finally ________ the time difference.', options: ['got used to', 'been used to', 'used to'], correct: 0, explanation: '“Got used to” is correct because it shows a change over time. “Been used to” is not the natural expression for that idea here.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'v1', text: '21. an instrument you play by blowing into it', options: ['a violin', 'a flute', 'a cello'], correct: 1, explanation: '“A flute” is correct because it is a wind instrument that you blow into. A violin and a cello are string instruments, so they do not match the definition.' },
        { id: 'v2', text: '22. the extra piece that performers do when the audience asks them to come back', options: ['encore', 'genre', 'concerto'], correct: 0, explanation: '“Encore” is correct because it is the extra performance given at the end. “Genre” means a type of music, so it does not fit here.' },
        { id: 'v3', text: '23. a musical instrument that you hit with sticks', options: ['piano', 'cello', 'drums'], correct: 2, explanation: '“Drums” is correct because they are played by hitting them with sticks. A cello is played with a bow, so it is clearly not the right choice.' },
        { id: 'v4', text: '24. a large group of people who sing together', options: ['chorus', 'choir', 'orchestra'], correct: 1, explanation: '“Choir” is correct because it means a group of singers. An orchestra is made up of instrumentalists, not singers.' },
        { id: 'v5', text: '25. a person who directs an orchestra', options: ['presenter', 'performer', 'conductor'], correct: 2, explanation: '“Conductor” is correct because this is the person who leads the orchestra. A performer may sing or play, but that is not the same role.' },
        { id: 'v6', text: '26. a string instrument that is played with the hands', options: ['bass guitar', 'violin', 'cello'], correct: 0, explanation: '“Bass guitar” is correct because it is a string instrument played with the hands. A violin and a cello are typically played with a bow.' },
        { id: 'v7', text: '27. You look very ________ in that dress and boots.', options: ['chic', 'romantic', 'psychic'], correct: 0, explanation: '“Chic” is correct because it means stylish and fashionable. “Psychic” is about special mental powers, so it makes no sense in this sentence.' },
        { id: 'v8', text: '28. Country and western isn’t my favourite musical ________.', options: ['encore', 'genre', 'ballet'], correct: 1, explanation: '“Genre” is correct because it means a category or type of music. “Encore” is an extra performance, not a category.' },
        { id: 'v9', text: '29. I think my best friend’s ________ – she always seems to know what I’m thinking!', options: ['psychologist', 'chic', 'psychic'], correct: 2, explanation: '“Psychic” is correct because it suggests someone can sense thoughts. “Psychologist” is a completely different word and profession.' },
        { id: 'v10', text: '30. Most ________ work for magazines, not newspapers.', options: ['paparazzi', 'photographs', 'conductors'], correct: 0, explanation: '“Paparazzi” is correct because it refers to photographers who follow famous people. “Photographs” are pictures, not people.' },
        { id: 'v11', text: '31. Wouldn’t it be great to have a ________ to drive us everywhere?', options: ['chauffeur', 'chef', 'barista'], correct: 0, explanation: '“Chauffeur” is correct because it means a driver. A chef cooks food, so that option does not fit the sentence.' },
        { id: 'v12', text: '32. I was so exhausted that I fell sleep as soon as my head hit the ________.', options: ['blanket', 'pillow', 'sheet'], correct: 1, explanation: '“Pillow” is correct because your head hits the pillow when you lie down in bed. A blanket and a sheet are part of the bed, but they are not the natural word here.' },
        { id: 'v13', text: '33. I could never share a hotel room with my brother – he ________ so loudly!', options: ['snores', 'yawns', 'naps'], correct: 0, explanation: '“Snores” is correct because snoring is the loud noise people make while sleeping. “Yawns” happens when you are tired, but not continuously all night.' },
        { id: 'v14', text: '34. I really mustn’t ________ tomorrow morning – I’ve got an early flight.', options: ['oversleep', 'sleepy', 'awake'], correct: 0, explanation: '“Oversleep” is correct because it means sleep longer than intended. “Sleepy” is an adjective, so it cannot complete the verb slot.' },
        { id: 'v15', text: '35. I like to sleep under a thick ________ in winter.', options: ['sheet', 'duvet', 'pillow'], correct: 1, explanation: '“Duvet” is correct because it is the thick cover you sleep under. A pillow goes under your head, so it is not the right word.' },
        { id: 'v16', text: '36. My son’s only three so he sometimes needs a ________ in the afternoon.', options: ['yawn', 'nap', 'nightmare'], correct: 1, explanation: '“Nap” is correct because it means a short sleep during the day. A yawn is just the action you do when you feel tired.' },
        { id: 'v17', text: '37. The doctor gave me ________ to help me sleep.', options: ['sleeping pills', 'sheets', 'a duvet'], correct: 0, explanation: '“Sleeping pills” is correct because they are medicine to help someone sleep. Sheets and a duvet are bedding, not treatment.' },
        { id: 'v18', text: '38. I flew home from New York yesterday so I still feel ________.', options: ['fast asleep', 'awake', 'jet-lagged'], correct: 2, explanation: '“Jet-lagged” is correct because it describes how you feel after travelling across time zones. “Awake” is too general and does not express that idea.' },
        { id: 'v19', text: '39. If I drink coffee too late I find it difficult to ________ asleep.', options: ['keep', 'drop', 'fall'], correct: 2, explanation: '“Fall” is correct because the natural expression is “fall asleep”. “Keep asleep” is not the normal collocation here.' },
        { id: 'v20', text: '40. The bed was so comfortable that I slept like a ________.', options: ['log', 'horse', 'stone'], correct: 0, explanation: '“Log” is correct because the expression is “sleep like a log”. The other two do not form the standard idiom.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['physi<b>c</b>ist', 'physi<b>c</b>s', 'physi<b>c</b>al'], correct: 0, explanation: 'In "physicist", the highlighted c is pronounced /s/. In "physics" and "physical", the highlighted c is pronounced /k/, so "physicist" is the different one.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['obst<b>a</b>cle', 'f<b>a</b>r-fetched', 'bot<b>a</b>nist'], correct: 1, explanation: 'In "obstacle" and "botanist", the highlighted a has an /ɒ/ sound. In "far-fetched", the highlighted a has an /ɑː/ sound, so "far-fetched" is the different one.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['occa<b>s</b>ion', 'inva<b>s</b>ion', 'invi<b>s</b>ible'], correct: 2, explanation: 'In "occasion" and "invasion", the highlighted s is pronounced /ʒ/. In "invisible", the highlighted s is pronounced /z/, so "invisible" is the different one.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['pr<b>o</b>ve', 'disc<b>o</b>ver', 'm<b>oo</b>n'], correct: 1, explanation: 'In "prove" and "moon", the highlighted vowel sound is /uː/. In "discover", the highlighted o has a different sound, so "discover" is the different one.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['g<b>e</b>nes', 'g<b>e</b>netics', 'g<b>e</b>neticist'], correct: 0, explanation: 'In "genes", the highlighted e is pronounced /iː/. In "genetics" and "geneticist", the highlighted e has a short unstressed vowel sound /ə/, so "genes" is the different one.' },
        { id: 'p6', text: ['6. Which is the correctly stressed syllable?'], options: ['sci<b>en</b>tist', 'scien<b>tist</b>', '<b>sci</b>entist'], correct: 2, explanation: 'The stress falls on the first syllable: SCIentist.' },
{ id: 'p7', text: ['7. Which is the correctly stressed syllable?'], options: ['<b>la</b>boratory', 'labo<b>ra</b>tory', 'labora<b>to</b>ry'], correct: 0, explanation: 'In this test version, the stress is shown on the first syllable: LAboratory.' },
{ id: 'p8', text: ['8. Which is the correctly stressed syllable?'], options: ['gene<b>ti</b>cist', 'ge<b>ne</b>ticist', 'geneti<b>cist</b>'], correct: 1, explanation: 'The stress falls on the second syllable: geNEticist.' },
{ id: 'p9', text: ['9. Which is the correctly stressed syllable?'], options: ['<b>phar</b>maceutical', 'pharma<b>ceu</b>tical', 'pharmaceu<b>ti</b>cal'], correct: 2, explanation: 'In this test version, the stress is marked on TI: pharmaceuTIcal.' },
{ id: 'p10', text: ['10. Which is the correctly stressed syllable?'], options: ['<b>ex</b>periment', 'ex<b>per</b>iment', 'experi<b>ment</b>'], correct: 0, explanation: 'Follow the stress position marked in this test version for EXperiment.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left text-lg leading-relaxed">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = "border-slate-100 text-slate-400 opacity-60";
                                if (isThisCorrect) style = "bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]";
                                else if (isThisSelected) style = "bg-red-50 border-red-500 text-red-950 font-bold";
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}