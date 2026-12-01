export const DIAS_DATA = Array.from({ length: 31 }, (_, index) => {
  const dia = index + 1;
  let config = {
    dia,
    titulo: `Día ${dia}`,
    mensaje: `Detalle especial para el día ${dia}.`,
    imagen: null,
    video: null,
    musica: null,
    miniatura: null,
    cupon: null,
    esEspecial: false
  };

  // --- DÍAS ESPECIALES ---
  if (dia === 8) {
    config.titulo = "4 Meses de Novios";
    config.esEspecial = true;
    config.musica = "/musica/BeginningMiddleEnd.mp3";
    config.miniatura = "/miniaturas/BeginningMiddleEnd.jpeg";
  } else if (dia === 12) {
    config.titulo = "🎂Feliz cumpleaños mi muchachita hermosa y preciosa 🎂";
    config.esEspecial = true;
  } else if (dia === 24) {
    config.titulo = "Noche Buena 🎄⭐";
    config.esEspecial = true;
  } else if (dia === 25) {
    config.titulo = "Navidad 🎅🎁";
    config.esEspecial = true;
  } else if (dia === 31) {
    config.titulo = "Año Nuevo 🎆🥂";
    config.esEspecial = true;
  }

  // --- DÍA 1 AL DÍA 10 ---
  if (dia === 1) {
    config.mensaje = "Mi amor, bienvenida a tu calendario de adviento, quiero decirte que me haces muy feliz y me llenas de tantos recuerdos increibles. Vengo a demostrarte lo fascinante que es cada día contigo mi corazón de melón";
    config.cupon = "Manzanita roja como el hilo que nos une";
  }
  if (dia === 2) {
    config.mensaje = "En este día del mes comenzamos a ver Si la vida te la da mandarinas, en una de las actividades que más me encanta hacer contigo, y espero poder terminar de ver la serie pero siempre recordar los momentos en que la vimos y las series que veremos. Te amo muto mi vida, seré tu acero o tu ratón de biblioteca, pero ten por seguro que sea lo que sea, seré tuyo";
    config.imagen = "/img/mandarina2.jpeg";
    config.cupon = "Ver Si la vida te da mandarinas comiendo un rico wantan";
  }
  if (dia === 3) {
    config.mensaje = "Mi amor, siempre que escucho las canciones de Humbe, ver el color celeste y los perritos no puedo evitar acordarme de tí y desear que ojalá estuvieras a mi lado en ese momento. Te amoooo";
    config.musica = "/musica/morfina.mp3";
    config.miniatura = "/miniaturas/morfina.jpg";
    config.cupon = "Vale por tu postre favorito pagado por mí.";
  }
  if (dia === 4) {
    config.mensaje = "El 4 de Junio dijiste que serías mi pesadilla por tu carácter, sigues siendo mi sueño y lo que más quiero en la vida, tu carácter no es un problema para mí. y quiero estar siempre ahí para tí sin importar que pase. Te amo incondicionalmente y a toda hora del día\n\nSi te consideras una pesadilla, para mí eres la mejor de mis pesadillas como dice la canción, te amo muto muto muto";
    config.musica = "/musica/Arcane.mp3";
    config.miniatura = "/miniaturas/arcane.jpg";
  }
  if (dia === 5) {
    config.mensaje = "Recuerdo nuestro primer beso muy especialmente, también eres el primer beso de toda mi vida mi amor, y no podría estar más feliz de que seas tú. El temblor de mi mano, el de mis palabras y el de mi caminar al traer aquel churro de forma \"peculiar\", lo hermosa que te veías y el atrevimiento que tuve al hacerte la propuesta: \"Gaby, te puedo dar un beso?\", la forma en que asentiste con la cabeza y lo nervioso que estaba por dartelo son cosas que jamás olvidaré porque estan marcadas en lo más produndo de mi ser. Y te lo repetire cuantas veces hagan falta porque tambien eres mi primer te amo y \"Te quiero tanto que te amo\".\n\nGracias por tus besos, por tus caricias y por tus abrazos mi amor, los aprecio cada uno, por muy pequeñitos que sean. Muakkk";
    config.imagen = "/img/primer_beso5.jpeg";
    config.cupon = "Muchos besos juntitos";
  }
  if (dia === 6) {
    config.mensaje = "En este día, estabamos en la uni y fuimos al Duarte a pedir algo para comer, en lo que los demás hablaban cualquier locura que se les ocurriera, no podía evitar fijarme en lo concentrada que eras al hacer ese barquito de papel, en todo ese rato, no hubo otra persona a mi alrededor que solo tú y el barquito.\n\nSiento que destacas ante todos aún sin hacer algo, y quiero seguirme fijando en tí por siempre y para siempre, que tu mirada siempre se encuentre con la mía y seamos testigos de la vida del otro. Te amoooooo y te seguiré amandoooo";
    config.imagen = "/img/barquito6.jpeg";
    config.cupon = "Un barquito, tu seras mi capitana toda la vida";
  }
  if (dia === 7) {
    config.mensaje = "Siempre recuerda que eres alguien muy especial, una muchacha muy pero que muy inteligente que piensa en todo y siempre se esfuerza por mejorar cada día aunque las cosas esten difíciles. En esos días en que sientas que no puedes más, espero poder ser tu compañía más no tu todo, porque la verdadera paz se encuentra en uno mismo, y yo estaré dispuesto a iluminar tu camino cuando haga falta, así como tú lo has hecho con el mío. Te amo al tres mil millones mi amorcito. Gracias por ser quien eres";
  }
  if (dia === 8) {
    config.mensaje = "Felices 4 meses juntos mi amooooor, qué rápido pasa el tiempo, aun recuerdo cuando estaba haciendo el ramo de flores, cuando estaba planchando mi camisa y lo impaciente que estaba en la ruta con una gran bolsa negra con miedo a que el ramo se rompiera\n\nAgradezco mucho los waffles que llevaste y tu compañia en todo ese momento en el parque japonés, y el que pudiera confesarte y asegurarte mi amor por tí y que quisimos formar la relación que tenemos ahora. Me haces el hombre más feliz del mundo cada día. Y escuchar tu risa cuando nos bajamos del bus porque un muchacho loco grito \"PARADAAA!!!\", fue muy reconfortarte para los nervios que me consumían ese día, nuestra plática sobre el Naruto del ramen en la ruta es de las pequeñas cosas que no olvidaré. Gracias por ser mi principio, por estar siendo mi medio y deseo que seas mi final con todas las ganas del mundo.\n\n5 años y sigo siendo tuyo\n10 años y sigo siendo tuyo\n50 años y sigo siendo tuyo\n\nY querré serlo por siempre mi amor, te amo demasiado que hasta he llegado a llorar de mis pensamientos de lo afortunado que soy por tener una novia tan fantástica e increíble como lo eres tú\n\nTe amo, te amo y te amo Gaby, gracias por pasar tus momentos conmigo, quiero que duremos muchisimo tiempo juntos y afrontemos las cosas que aún no estan por venir, Te adorooo";
  }
  if (dia === 9) {
    config.mensaje = "Cada día que pasa y no estas a mi lado se siente una eternidad invivible, porque vivo con el deseo de volverte a ver cuando me estoy despidiendo, y maldiciendo el tiempo porque pasa muy rápido cuando estamos juntos.\n\nA veces quisiera que no existiera ningún limite en la realidad que nos impida seguir juntos todo lo que quisieramos y no dejar de estarlo, espero con ansias poder tener un lugar contigo al cuál llamar \"Nuestro hogar\", y poder fusionar tu vida con la mía.\n\nTe amo muto mutisimo mi amor";
  }
  if (dia === 10) {
    config.mensaje = "No me da pereza ni tedio hacerte cositas con mis propias manitos mi amor, porque tu me das la fuerza y la paciencia para todas las cosas, te agradezco por ser alguien tan importante en mi vida";
    config.cupon = "Manualidad hecha por las manos de la personita que te ama muto muto";
  }

  // --- DÍA 11 AL DÍA 20 ---
  if (dia === 11) {
    config.mensaje = "En esta hora siempre pido que podamos estar juntos muto muto tiempo y que podamos lograr todo lo que nos propongamos, tu eres mi mayor meta, mi deseo y mi lugar seguro en el mundo. Haré lo que haga falta para verte feliz y alegrarte los días aunque sea un poco, y si no es asi, acompañarte en todo el proceso y estar pendiente de ti. Te amo muchisimo";
  }
  if (dia === 12) {
    config.mensaje = "Feliz cumpleaños mi corazón de melón, agradezco mucho este nuevo año de vida que lograste y me alegra mucho estar en tu vida para poder celebrarlo contigo. Eres alguien muy especial con una chispa única que vuelve cualquier ambiente en uno de confianza, gracias por estar en este mundo y ser el mío. Cada año que pase te amaré más que el anterior, conoceremos más de nuestra persona y sabremos convivir con nuestras nuevas experiencias. Te deseo lo mejor siempre y puedas disfrutar este día al máximo, así como el resto de tu vida. Si bien solo un día cumples años, querré hacerte feliz toditos los días. Gracias por todo mi amor.";
  }
  if (dia === 13) {
    config.mensaje = "Un día como hoy, fuimos a donar sangre para salvar la vida de alguna persona y llevarnos un juguito de por medio, pero no hubiera sabido que la persona quien se salvaría seria yo, porque pude encontrar tu amor en los pequeños actos de ese día. Tu calor siempre ha sido reconfortante y le gana al frío que se sentía en la sala de donaciones. Agradezco mucho haberte enviado la propuesta de ir y pasar todo ese rato juntos, cada día aprendo a apreciar más tu compañía, y el placer que me da que estes al ladito mío. Te amo muto mi amor";
    config.imagen = "/img/donar_sangre13.jpeg";
  }
  if (dia === 14) {
    config.mensaje = "Recuerda que eres la persona más espectacular de este mundo, capaz de hacer de todo y con un gran espíritu . También tienes un lado tierno, lindísimo y acogedor donde me siento escuchado, comprendido y muy pero que muy amado por tí. Te amo con toda el corazón y todas mis ganas";
  }
  if (dia === 15) {
    config.mensaje = "Ya estamos a medidados de mes mi amor, gracias por seguir con tu calendario de adviento, espero te este gustando.\n\nMe encanta hacer este tipo de cosas para tí, y las haré mejor aun con el tiempo, sin tu amor no podría comprender muchas cosas como lo es sentir que tienes a una persona especial en tu vida con quien puedes contar, hablarle de todo o no hablar y aun así disfrutar de un abrazo sin ninguna palabra, solo nosotros dos en este mundo\n\nTe amo y te amaré siempre mi amor. Te mando un gran abrazote, me aseguraré de dartelo en persona";
  }
  if (dia === 16) {
    config.mensaje = "En este día del mes pasado nos tocó la defensa de nuestros proyectos, aún no me saco de la cabeza lo lindisima que estabas y mi corazón latiendo a mil por hora por tí, soy muy afortunado de tener a alguien con una gran belleza y unos hermosos sentimientos y forma de amar. Muakkkk";
    config.imagen = "/img/dia_defensa16.jpeg";
    config.cupon = "Ranchitas de Pizza bien licas";
  }
  if (dia === 17) {
    config.mensaje = "Un día como hoy mi amor, tuvimos nuestros primeros mensajes que recuerdo con mucho cariño, y estoy infinitamente agradecido porque debido a ellos pudimos empezar a hablar, irnos conociendo y sentir que el tiempo juntos nunca era suficiente. Te sincero de nuevo que te escribía específicamente a tí para poder hablar aunque fuera un poco contigo. Gracias por convertirte en parte fundamental de mi vida y alegrarme siempre con una sonrisa tuya, por más pequeña que fuera\n\nTe amoooooo\nTe amoooooooooooo\nTe amoooooooooooooooooooooooo\nTe aaaaaaaammmmmmoooooooooooooooooo";
    config.imagen = "/img/primer_mensaje17.jpeg";
  }
  if (dia === 18) {
    config.mensaje = "Día en que comenzo la travesía de las galletitas, te la dí muestras jugabamos al UNO, estabas hasta el otro lado de la mesa, es un recuerdo muy especial de tí";
    config.imagen = "/img/galletita18.jpeg";
    config.cupon = "Muchas Galletitaaassss";
  }
  if (dia === 19) {
    config.mensaje = "Algún día lo firmarás mi amor???";
    config.imagen = "/img/loba19.jpeg";
  }
  if (dia === 20) {
    config.mensaje = "Un día como hoy, me llevaste nuestra primera Canada Dry, y las guardo con mucho cariño, son otro recuerdo muy valioso que tengo de tí";
    config.imagen = "/img/primera_canadadry20.jpeg";
    config.cupon = "Canada Dry o Aguita Cielo";
  }

  // --- DÍA 21 AL DÍA 31 ---
  if (dia === 21) {
    config.mensaje = "No odio los lunes, ni el pasar del tiempo ni la rutina, porque basta con que a mi vida tu te sumes para hacer de mi vida una maravilla\n\nTe amo muto mi amorchito, quiero pasar todos mis días contigo, el amor de mi vidaaaa\n\nTE AMOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO";
  }
  if (dia === 22) {
    config.mensaje = "Hace un mes que probamos los dumpling que habíamos visto, pero lo que más me gustará probar es un beso tuyo. MUAKKK";
    config.imagen = "/img/dumpling22.jpeg";
    config.cupon = "Comer dumplings de chaina chainis";
  }
  if (dia === 23) {
    config.mensaje = "Este día, hicimos unos ricos ricos panqueques, tu siendo la mera tuanini vitrini te salieron redondidos y ricos, amo pasar tiempo contigo y hacer lo que sea a tu lado, me diverti muchisimo ese día (No mi amor, no eres un payasito). Gracias por hacer mejor cada momento, te amo muto y demasiadooo";
    config.video = "/img/paquetes23.mp4";
    config.musica = "/musica/SERENDIPITY.mp3";
    config.miniatura = "/miniaturas/serendipity.jpg";
    config.cupon = "Hacer panqueques redonditos";
  }
  if (dia === 24) {
    config.mensaje = "Feliz noche buena mi amoooooooor, ya quiero verte y darte besitos y abrazos navideños\n\nQue la pasemos bien y nos divirtamos mucho mucho mucho\nNo podría tener un mejor regalo que tu amor\n\nTI AMOOOOOOOOO";
  }
  if (dia === 25) {
    config.mensaje = "FELIZ NAVIDAD AMOOOOR, si estas viendo esto porque pasaste del 24 al 25 sin dormir, buenos dias tambien mi amor\n\nEstar contigo es todo para mí, gracias por dar todo de tí, por ser paciente conmigo y guiarme cuando más me hace falta. Seré cada vez mejor por tí y siempre pondré de mi parte para que estemos tranquilos y juntitos. Te mando un cálido abrazo y muchisimos besitos en la frente. Muakkk\n\nTe amo muto muton";
  }
  if (dia === 26) {
    config.mensaje = "Otro día como hoy, fue nuestra primera vez jugando lobox, y has demostrado ser toda una mera mera, la mejor, la number one, la mera tuanini de las tuanini vitrini\n\nDesde el Juego del calamar hasta ir de Fashion, he disfrutado todos los jueguitos contigo, y quiero que los sigamos disfrutando chempre\n\nTambien es cuando comenzaste a ir al gym mi amor, admiro tu constancia, disciplina y fuerza, quiero ser como tú para estas fechas y mejorar a tu ladito\n\nTii amoooo mi tuaniniiiiiiiiiiiiiii";
    config.imagen = "/img/lobox26.jpeg";
    config.cupon = "Jugar lobox";
  }
  if (dia === 27) {
    config.mensaje = "Chocolatitos de tu chocolate";
    config.cupon = "Chocolates que te gustan muto";
  }
  if (dia === 28) {
    config.mensaje = "Tus ojitos son los más preciosos de todos los multiversos";
    config.imagen = "/img/ojitos28.jpeg";
  }
  if (dia === 29) {
    config.mensaje = "Un pollito para el que tiene el corazon de uno";
    config.imagen = "/img/pollito29.jpeg";
    config.cupon = "Caramelitos y Naranjitas dulcesss";
  }
  if (dia === 30) {
    config.mensaje = "Tambien te cocinaré en un futuro no muy lejano";
    config.cupon = "Comidita hecha 100% por mí";
  }
  if (dia === 31) {
    config.mensaje = "Llegaste al final de tu calendario mi amoooor, muchas felicidades, no creas que la felicidad se acaba aquí, siempre querre darte regalitos y todo lo que te mereces, estoy plenamente agradecido de conocerte y de amarte, eres mi parte favorita del año sin duda alguna, gracias por el mejor año que pude haber tenido mi amorcito bello, siempre te tengo en mi corazón y en mis pensamientos. Que podamos seguir juntos todos los años de nuestras vidas y los disfrutemos todos toditos.\n\nCada experiencia contigo es inolvidable, siempre dejas una gran huella dentro de mí, y espero que nos sigamos entendiendo chempre chempre\n\nTe amo muto mutisimo mi amooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooor";
  }

  return config;
});