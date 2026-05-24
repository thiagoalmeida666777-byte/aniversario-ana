// SITE PRONTO PARA HOSPEDAR ❤️ // // COMO COLOCAR ONLINE: // 1. Copie esse código para um projeto React/Next.js // 2. Faça upload no Github // 3. Entre em: https://vercel.com // 4. Clique em 'Add New Project' // 5. Conecte seu Github // 6. Clique em Deploy // // Você receberá um link como: // https://aniversario-meu-amor.vercel.app // // Depois você pode: // - adicionar músicas // - colocar fotos reais // - trocar textos // - mudar cores // - adicionar animações // // O site já está responsivo para celular ❤️

export default function RomanticBirthdaySite() { const relationshipStart = new Date('2026-03-01T00:00:00'); const now = new Date(); const diff = now - relationshipStart;

const days = Math.floor(diff / (1000 * 60 * 60 * 24)); const hours = Math.floor((diff / (1000 * 60 * 60)) % 24); const minutes = Math.floor((diff / (1000 * 60)) % 60); const seconds = Math.floor((diff / 1000) % 60);

const reasons = [ { title: 'Seu cabelo ❤️', text: 'Amo os seus cachinhos, tão perfeitos quanto você.' }, { title: 'Seus olhos 👀', text: 'Seu olhar é muito lindo e mexe comigo de um jeito inexplicável.' }, { title: 'Seu humor 😂', text: 'Com você eu rio e me sinto feliz até quando meu dia está horrível. Você é a solução de tudo para mim.' }, { title: 'Sua risada ✨', text: 'Sua risada é uma luz para minha vida, amo demais.' }, { title: 'Sua voz 🎶', text: 'Quando escuto sua voz, o meu coração se abre e fico cada vez mais apaixonado.' }, { title: 'Seu sorriso 💖', text: 'Seu sorriso é o mais sincero que eu vejo. É ele que ilumina meus dias e me mostra o seu amor por mim.' }, { title: 'Como você me faz sentir 🥹', text: 'Quando eu falo com você eu fico mais alegre, mais solto e até um pouco mais safado e apaixonado às vezes KKKKKKK.' }, { title: 'Nosso futuro 🌹', text: 'Espero continuar com você sempre em minha vida, independente do que aconteça.' } ];

return ( <div className="min-h-screen bg-gradient-to-b from-[#2b0000] via-[#4d0019] to-black text-white overflow-hidden relative font-sans"> <div className="absolute inset-0 opacity-20"> <div className="absolute top-10 left-10 text-6xl animate-pulse">❤️</div> <div className="absolute top-32 right-20 text-4xl animate-bounce">💖</div> <div className="absolute bottom-20 left-20 text-5xl animate-pulse">🌹</div> <div className="absolute bottom-32 right-10 text-6xl animate-bounce">❤️</div> </div>

<section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative z-10">
    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-red-300 drop-shadow-lg">
      Feliz aniversário, meu amor ❤️
    </h1>

    <p className="max-w-4xl text-lg md:text-2xl leading-relaxed bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-red-300/20">
      Parabéns meu amor ❤️, muito obrigado por estar ao meu lado desde 1 de março,
      por compartilhar o seu coração e o seu carinho comigo. Espero que continuemos
      um ao lado do outro independente de qualquer situação, e que esse ano,
      se Deus quiser, eu consiga ir ver você.
      <br /><br />
      Que Deus lhe guarde, lhe dê muitos anos de vida e abençoe grandemente você
      e sua família. Eu sempre irei estar aqui, independente do que acontecer:
      na sua tristeza, na sua raiva, no seu estresse, na sua alegria...
      em qualquer momento.
      <br /><br />
      Irei dar o meu máximo para você e continuar vendo o sorriso, a voz e o olhar
      de quem eu me apaixonei e de quem eu tanto amo.
      <br /><br />
      Que sua vida continue sendo iluminada e que você conquiste tudo o que sonha.
      Aproveite muito o seu dia minha princesa, você merece demais.
      <br /><br />
      Eu te amo demais meu amor, e sempre te amarei.
      Me desculpe por todas as brigas, confusões ou momentos em que te deixei triste.
      Mas independente de tudo, eu sempre vou me importar com você.
      <br /><br />
      Aproveite esse belíssimo dia meu amor, ele é todinho seu.
      <br /><br />
      <span className="text-red-300 text-3xl font-bold">
        Feliz aniversário minha bbzinha ❤️
      </span>
    </p>
  </section>

  <section className="py-24 px-6 relative z-10">
    <h2 className="text-5xl font-bold text-center mb-12 text-red-200">
      ⏳ Nosso Tempo Juntos
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
      {[ 
        { label: 'Dias', value: days },
        { label: 'Horas', value: hours },
        { label: 'Minutos', value: minutes },
        { label: 'Segundos', value: seconds }
      ].map((item, index) => (
        <div
          key={index}
          className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center shadow-xl border border-red-300/20"
        >
          <div className="text-5xl font-bold text-red-300">{item.value}</div>
          <div className="mt-2 text-lg">{item.label}</div>
        </div>
      ))}
    </div>

    <p className="text-center mt-10 text-2xl text-red-100 italic">
      “Cada segundo ao seu lado vale mais que uma vida inteira sem você.”
    </p>
  </section>

  <section className="py-24 px-6 relative z-10">
    <h2 className="text-5xl font-bold text-center mb-14 text-red-200">
      💌 Motivos pelos quais eu te amo
    </h2>

    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
      {reasons.map((reason, index) => (
        <div
          key={index}
          className="bg-gradient-to-br from-red-900/40 to-black/40 border border-red-300/20 rounded-3xl p-8 shadow-2xl hover:scale-105 transition-all duration-300"
        >
          <h3 className="text-3xl font-bold text-red-300 mb-4">
            {reason.title}
          </h3>
          <p className="text-lg leading-relaxed text-red-50">
            {reason.text}
          </p>
        </div>
      ))}
    </div>
  </section>

  <section className="py-24 px-6 relative z-10 text-center">
    <h2 className="text-5xl font-bold mb-10 text-red-200">
      📸 Nosso Mundinho
    </h2>

    <p className="text-xl max-w-3xl mx-auto text-red-100 mb-12">
      Aqui você pode colocar as fotos favoritas de vocês dois.
      Cada foto pode ter uma frase especial lembrando momentos únicos.
    </p>

    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {[1,2,3,4,5,6].map((item) => (
        <div
          key={item}
          className="h-72 rounded-3xl bg-white/10 border border-red-300/20 flex items-center justify-center text-center p-6 shadow-xl hover:scale-105 transition-all"
        >
          <div>
            <div className="text-6xl mb-4">📷</div>
            <p className="text-red-100">
              Coloque aqui uma foto especial de vocês ❤️
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>

  <section className="py-24 px-6 relative z-10">
    <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-xl rounded-[40px] p-10 border border-red-300/20 shadow-2xl text-center">
      <h2 className="text-5xl font-bold mb-8 text-red-200">
        🌙 Uma promessa
      </h2>

      <p className="text-2xl leading-relaxed text-red-50">
        Independente do que acontecer...
        <br /><br />
        eu vou continuar escolhendo você.
        <br /><br />
        Em todas as versões da minha vida,
        em todos os futuros possíveis,
        em todos os universos.
        <br /><br />
        Porque amar você foi a melhor coisa que já aconteceu comigo ❤️
      </p>
    </div>
  </section>

  <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 relative z-10">
    <h2 className="text-6xl font-bold text-red-300 animate-pulse mb-8">
      Eu te amo meu amor ❤️
    </h2>

    <button
      className="px-10 py-5 rounded-full bg-red-700 hover:bg-red-600 transition-all text-2xl font-bold shadow-2xl"
      onClick={() => alert('Então promete continuar comigo pra sempre? 🥹❤️')}
    >
      Clique aqui se ainda me ama ❤️
    </button>

    <p className="mt-10 text-red-100 text-xl italic">
      “Você é o meu lugar favorito no mundo.”
    </p>
  </section>
</div>

); }
