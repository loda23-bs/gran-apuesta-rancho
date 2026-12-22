// Datos del juego La Gran Apuesta del Rancho
/* ===================== DATOS ===================== */
const AREAS={mecanica:['Mecánica','🔧'],medicina:['Medicina','🩺'],arquitectura:['Arquitectura','🏛️'],robotica:['Robótica y programación','🤖'],logistica:['Logística','🚚'],alimentos:['Alimentos','🧪'],administracion:['Administración','📊'],general:['General','🧠']};
const DEF_TEAMS=[
 {name:'Equipo Rojo',members:[['Tío Humberto','mecanica'],['Fer','medicina'],['Mahetzi','logistica'],['Leo','arquitectura'],['Rafa','robotica'],['Wany','general'],['Ary','general'],['Noé','general']]},
 {name:'Equipo Azul',members:[['Emiliano','mecanica'],['Jay','alimentos'],['Ángel','arquitectura'],['Emanuel','general'],['Logan','administracion'],['Fany','general'],['Lalo','general'],['Nati','general']]}];

// Precio justo: precios de referencia aproximados en pesos mexicanos (el juez los puede corregir)
const PRODUCTS=[
 {e:'🎮',b:'Sony',n:'PlayStation 5 Slim con lector de discos',c:'Tecnología',d:'Consola Sony de 9.ª generación, modelo Slim (2023) con lector de discos Ultra HD Blu-ray. 1 TB de almacenamiento SSD, juegos en 4K hasta 120 fps y trazado de rayos. Incluye un control inalámbrico DualSense, cable HDMI y de corriente. Nueva, en caja.',p:11999},
 {e:'🕹️',b:'Nintendo',n:'Nintendo Switch 2',c:'Tecnología',d:'Consola híbrida de Nintendo (2025): se juega en la tele con el dock o en modo portátil. Pantalla LCD de 7.9" Full HD a 120 Hz, salida 4K en la tele, 256 GB de almacenamiento y dos controles Joy-Con 2 magnéticos. Versión básica, sin juego incluido.',p:9999},
 {e:'💻',b:'Apple',n:'MacBook Air 13" con chip M4',c:'Tecnología',d:'Laptop Apple de 13.6" (2025) con chip M4 de 10 núcleos, 16 GB de memoria unificada y 256 GB SSD. Pantalla Liquid Retina, hasta 18 horas de batería, cámara de 12 MP, sin ventilador y peso de 1.24 kg. Nueva, precio de lista en tienda.',p:21999},
 {e:'🎧',b:'Apple',n:'AirPods Pro 2',c:'Tecnología',d:'Audífonos inalámbricos Apple de 2.ª generación con cancelación activa de ruido, modo ambiente, audio espacial y chip H2. Estuche de carga USB-C con bocina y MagSafe, hasta 6 horas de música por carga y 30 horas con el estuche. Resistentes al agua y al sudor (IP54).',p:5499},
 {e:'📺',b:'Samsung',n:'Pantalla 65" Crystal UHD 4K',c:'Tecnología',d:'Smart TV Samsung de 65 pulgadas (1.65 m de diagonal), resolución 4K UHD, HDR, procesador Crystal 4K y sistema Tizen con Netflix, YouTube y Disney+. Tres entradas HDMI, control remoto incluido. Modelo de línea de entrada, nueva.',p:10999},
 {e:'📱',b:'Apple',n:'iPhone 16 Pro Max 256 GB',c:'Tecnología',d:'Celular Apple (2024) de 6.9" Super Retina XDR a 120 Hz, cuerpo de titanio, chip A18 Pro y 256 GB de almacenamiento. Triple cámara de 48 MP con zoom óptico 5x, botón Control de Cámara y batería para todo el día. Nuevo, liberado, precio de lista en México.',p:32999},
 {e:'🚗',b:'Nissan',n:'Nissan Versa Sense',c:'Autos y lujo',d:'Sedán compacto Nissan modelo 2025, versión de entrada Sense: motor 1.6 L de 118 hp, transmisión manual de 5 velocidades, 6 bolsas de aire, aire acondicionado, pantalla de 7" y frenado de emergencia. Nuevo, de agencia, precio de lista sin enganche.',p:315000},
 {e:'⚡',b:'Tesla',n:'Tesla Model 3',c:'Autos y lujo',d:'Sedán 100% eléctrico Tesla, versión de tracción trasera (Long Range RWD). Hasta 584 km de autonomía, 0 a 100 km/h en unos 6 segundos, pantalla central de 15.4", Autopilot básico y carga rápida en Supercargadores. Nuevo, precio de lista en México.',p:819000},
 {e:'⌚',b:'Rolex',n:'Rolex Submariner Date (acero)',c:'Autos y lujo',d:'Reloj de buceo suizo Rolex, referencia Submariner Date de 41 mm en acero Oystersteel, bisel giratorio negro de cerámica Cerachrom y brazalete Oyster. Movimiento automático calibre 3235, 70 horas de reserva, resistente a 300 m. Precio de boutique oficial (en reventa suele costar más).',p:230000},
 {e:'🏎️',b:'Lamborghini',n:'Lamborghini Temerario',c:'Autos y lujo',d:'Superdeportivo Lamborghini (2025) híbrido enchufable: motor V8 biturbo de 4.0 L más 3 motores eléctricos, 920 hp en total, 0 a 100 km/h en 2.7 segundos y velocidad máxima de 343 km/h. Tracción integral, caja de doble embrague de 8 velocidades. Nuevo, precio aproximado en México.',p:7500000},
 {e:'👟',b:'Nike',n:'Air Jordan 1 Retro High OG',c:'Autos y lujo',d:'Tenis Nike Air Jordan 1 Retro High OG para hombre, bota alta de piel con la clásica Swoosh y logo Wings, suela de goma con unidad Air en el talón. Colores de línea (no edición limitada). Nuevos, precio de tienda oficial.',p:3899},
 {e:'👜',b:'Louis Vuitton',n:'Bolsa Neverfull MM',c:'Autos y lujo',d:'Bolsa tote Louis Vuitton modelo Neverfull MM (tamaño mediano: 31 × 28 × 14 cm) en lona Monogram con detalles de piel natural, correas para el hombro y bolsita interior desmontable. Nueva, precio de boutique oficial.',p:46000},
 {e:'🥤',b:'Oster',n:'Licuadora Oster de vaso de vidrio',c:'Casa y rancho',d:'Licuadora Oster clásica de 10 velocidades con vaso de vidrio refractario de 1.25 litros, cuchilla de acero inoxidable de 6 puntas y motor de 600 W. Base cromada. Nueva, precio en tienda departamental.',p:1299},
 {e:'🧊',b:'Mabe',n:'Refrigerador Mabe 14 pies cúbicos',c:'Casa y rancho',d:'Refrigerador Mabe de dos puertas (congelador arriba) de 14 pies cúbicos (unos 400 litros), sistema sin escarcha (No Frost), acabado acero inoxidable, despachador de agua interior y repisas de vidrio templado. Nuevo, precio en tienda.',p:10499},
 {e:'🚜',b:'John Deere',n:'Tractor John Deere 5075E',c:'Casa y rancho',d:'Tractor agrícola John Deere serie 5E, modelo 5075E: motor diésel de 3 cilindros con 75 hp, tracción 4×4, transmisión de 12 velocidades adelante y 12 atrás, toma de fuerza y enganche de 3 puntos para implementos. Nuevo, de agencia.',p:950000},
 {e:'🪚',b:'Stihl',n:'Motosierra Stihl MS 250',c:'Casa y rancho',d:'Motosierra Stihl MS 250 de gasolina, motor de 45.4 cc y 3 hp, espada de 16 pulgadas (40 cm), peso de 4.6 kg. Para cortar leña, podar árboles y trabajos de rancho. Nueva, precio de distribuidor.',p:7999},
 {e:'🐄',b:'Ganado',n:'Vaca lechera Holstein',c:'Casa y rancho',d:'Vaca de raza Holstein (blanca con manchas negras) de unos 2 a 3 años, de primer o segundo parto, con registro sanitario. Produce en promedio de 20 a 30 litros de leche al día. Precio en una subasta ganadera en México.',p:40000},
 {e:'🐎',b:'Ganado',n:'Caballo Cuarto de Milla registrado',c:'Casa y rancho',d:'Caballo Cuarto de Milla (American Quarter Horse) de unos 4 años, con registro de raza, manso y domado para montar y para trabajo de rancho. Raza famosa por ser la más rápida en carreras de un cuarto de milla. Precio de criadero.',p:80000},
 {e:'🧺',b:'Whirlpool',n:'Lavadora Whirlpool 20 kg',c:'Casa y rancho',d:'Lavadora automática Whirlpool de carga superior con capacidad para 20 kg de ropa, 12 ciclos de lavado, agitador, centrifugado y tapa de cristal templado. Color gris o blanco. Nueva, precio en tienda departamental.',p:9999},
 {e:'💦',b:'Kärcher',n:'Hidrolavadora Kärcher K2',c:'Casa y rancho',d:'Hidrolavadora eléctrica Kärcher K2 de 1,400 W, presión de hasta 1,600 PSI (110 bar), 6 metros de manguera y lanza con boquilla para lavar coches, banquetas, muebles de jardín y herramienta. Nueva, precio en tienda.',p:2299}];

// Trivia numérica (1 contra 1)
const TRIVIA=[
 {c:'Cultura general',q:'¿Cuántos huesos tiene el cuerpo de un adulto?',a:206,u:'huesos',f:'Un bebé nace con unos 300; varios se fusionan al crecer.'},
 {c:'Cultura general',q:'¿En qué año llegó el ser humano a la Luna por primera vez?',a:1969,u:'',f:'El Apolo 11 alunizó el 20 de julio de 1969.'},
 {c:'Cultura general',q:'¿Cuántas teclas tiene un piano estándar?',a:88,u:'teclas',f:'52 blancas y 36 negras.'},
 {c:'Cultura general',q:'¿Cuántos metros mide la Torre Eiffel (con antenas)?',a:330,u:'m',f:'Cuando se construyó en 1889 medía 300 m.'},
 {c:'Cultura general',q:'¿Cuántos kilómetros por segundo recorre la luz (aprox.)?',a:300000,u:'km/s',f:'El valor exacto es 299,792 km/s.'},
 {c:'Cultura general',q:'¿Cuántos kilómetros mide la Gran Muralla China contando todas sus secciones?',a:21196,u:'km',f:'Es el dato oficial de la medición de China en 2012.'},
 {c:'México',q:'¿En qué año se fundó México-Tenochtitlan?',a:1325,u:'',f:'Según la tradición, donde vieron el águila sobre el nopal.'},
 {c:'México',q:'¿Cuántos millones de habitantes tenía México en el Censo 2020?',a:126,u:'millones',f:'El Censo 2020 del INEGI contó 126 millones de personas.'},
 {c:'México',q:'¿Cuántos metros de altura tiene el Pico de Orizaba?',a:5636,u:'m',f:'Es la montaña más alta de México.'},
 {c:'México',q:'¿En qué año se inauguró el Estadio Azteca?',a:1966,u:'',f:'Fue sede de las finales de los Mundiales de 1970 y 1986.'},
 {c:'México',q:'¿Cuántos estados tiene México, sin contar la Ciudad de México?',a:31,u:'estados',f:'Con la CDMX son 32 entidades federativas.'},
 {c:'México',q:'¿Cuántos metros mide de alto la Pirámide del Sol en Teotihuacan (aprox.)?',a:65,u:'m',f:'Es una de las pirámides más grandes de Mesoamérica.'},
 {c:'Profesiones · Medicina',q:'¿Cuántas veces late el corazón de un adulto en un día (aprox.)?',a:100000,u:'latidos',f:'Unos 70 latidos por minuto dan cerca de 100 mil al día.'},
 {c:'Profesiones · Medicina',q:'¿Cuántos litros de sangre tiene un adulto (aprox.)?',a:5,u:'litros',f:'Un adulto tiene entre 4.5 y 5.5 litros.'},
 {c:'Profesiones · Medicina',q:'¿Cuántos dientes tiene un adulto contando las muelas del juicio?',a:32,u:'dientes',f:'Sin las muelas del juicio son 28.'},
 {c:'Profesiones · Arquitectura',q:'¿Cuántos metros mide el Burj Khalifa de Dubái?',a:828,u:'m',f:'Es el edificio más alto del mundo desde 2010.'},
 {c:'Profesiones · Mecánica',q:'¿Cuántos caballos de fuerza tiene un Bugatti Chiron?',a:1500,u:'hp',f:'Su motor W16 tiene cuatro turbos.'},
 {c:'Profesiones · Programación',q:'¿En qué año se publicó la primera versión de Python?',a:1991,u:'',f:'La creó Guido van Rossum.'},
 {c:'Profesiones · Robótica',q:'¿Cuántos ejes (grados de libertad) tiene un brazo robótico industrial típico?',a:6,u:'ejes',f:'Con 6 ejes puede llegar a cualquier punto y orientación.'},
 {c:'Profesiones · Alimentos',q:'¿A cuántos °C se pasteuriza la leche en el método rápido (HTST)?',a:72,u:'°C',f:'Se calienta a 72 °C por 15 segundos.'},
 {c:'Profesiones · Logística',q:'¿Cuántos contenedores (TEU) carga el barco portacontenedores más grande del mundo (aprox.)?',a:24000,u:'TEU',f:'Los más grandes, como el MSC Irina, pasan de 24 mil.'},
 {c:'Profesiones · Administración',q:'¿En qué año se fundó Grupo Bimbo?',a:1945,u:'',f:'Nació en la Ciudad de México.'}];

// Retos de especialista: nadie puede contestar la pregunta de su propia área
const ESP=[
 {a:'mecanica',q:'Si un coche echa humo AZUL por el escape, ¿qué suele indicar?',o:['Que está quemando aceite','Que le falta gasolina','Que la batería está baja','Que las llantas están desinfladas'],k:0,x:'Humo azul = aceite. Humo blanco espeso = anticongelante. Humo negro = demasiada gasolina.'},
 {a:'mecanica',q:'¿Qué hace el alternador?',o:['Enfría el motor','Carga la batería con el motor encendido','Cambia las velocidades','Frena las llantas'],k:1,x:'El alternador genera electricidad cuando el motor gira y recarga la batería.'},
 {a:'mecanica',q:'Un rechinido agudo al frenar normalmente indica…',o:['Aceite sucio','Balatas gastadas','Falta de aire en llantas','Radiador tapado'],k:1,x:'Muchas balatas traen un testigo metálico que rechina cuando ya están gastadas.'},
 {a:'medicina',q:'¿Qué órgano produce la insulina?',o:['Hígado','Riñón','Páncreas','Vesícula'],k:2,x:'El páncreas produce insulina para controlar el azúcar en la sangre.'},
 {a:'medicina',q:'Ves a alguien tirado en el piso. ¿Qué haces PRIMERO?',o:['Darle agua','Revisar que el lugar sea seguro y si responde y respira','Levantarlo rápido','Ponerle alcohol en la nariz'],k:1,x:'Primero tu seguridad, luego ver si responde y respira, y pedir ayuda al 911.'},
 {a:'medicina',q:'¿Cuál es el hueso más largo del cuerpo?',o:['Húmero','Tibia','Fémur','Columna'],k:2,x:'El fémur, en el muslo, es el hueso más largo y fuerte.'},
 {a:'arquitectura',q:'En un plano a escala 1:100, ¿cuánto miden en la realidad 5 cm del plano?',o:['50 cm','5 m','50 m','500 m'],k:1,x:'1:100 significa que 1 cm del plano = 100 cm reales. 5 cm = 500 cm = 5 m.'},
 {a:'arquitectura',q:'¿Qué arquitecto mexicano ganó el Premio Pritzker en 1980?',o:['Luis Barragán','Pedro Ramírez Vázquez','Ricardo Legorreta','Teodoro González de León'],k:0,x:'Luis Barragán, famoso por sus muros de colores y el uso de la luz.'},
 {a:'arquitectura',q:'¿Qué elemento de un edificio trabaja principalmente a COMPRESIÓN (lo aplastan)?',o:['Un cable','Una columna','Un tirante','Una cuerda'],k:1,x:'La columna recibe el peso de arriba y lo baja al suelo: trabaja a compresión.'},
 {a:'robotica',q:'Un robot está en (0,0) mirando al norte. Avanza 2, gira a la derecha, avanza 3, gira a la derecha, avanza 1. ¿Dónde queda?',o:['(3, 1)','(2, 3)','(3, 3)','(1, 3)'],k:0,x:'Avanza al norte a (0,2), gira al este y llega a (3,2), gira al sur y baja a (3,1).'},
 {a:'robotica',q:'¿Cuánto vale el número binario 1010 en decimal?',o:['8','10','12','1010'],k:1,x:'1×8 + 0×4 + 1×2 + 0×1 = 10.'},
 {a:'robotica',q:'Un sensor que mide distancias usando ondas de sonido se llama…',o:['Infrarrojo','Giroscopio','Ultrasónico','Termopar'],k:2,x:'El ultrasónico manda un sonido y mide cuánto tarda en regresar el eco.'},
 {a:'logistica',q:'¿Qué significa FIFO en un almacén?',o:['Lo último que entra sale primero','Lo primero que entra sale primero','Lo más caro sale primero','Se vende al azar'],k:1,x:'First In, First Out: lo que llegó primero se despacha primero.'},
 {a:'logistica',q:'Un camión recorre 300 km a 60 km/h. ¿Cuántas horas tarda?',o:['3','4','5','6'],k:2,x:'Tiempo = distancia ÷ velocidad = 300 ÷ 60 = 5 horas.'},
 {a:'logistica',q:'¿Qué es un "cuello de botella" en un proceso?',o:['La etapa más lenta, que frena todo','El almacén más grande','Un tipo de envase','El cliente más importante'],k:0,x:'Toda la línea solo va tan rápido como su etapa más lenta.'},
 {a:'alimentos',q:'¿Para qué sirve pasteurizar la leche?',o:['Para hacerla más dulce','Para eliminar microbios dañinos con calor','Para quitarle la grasa','Para hacerla en polvo'],k:1,x:'Se calienta un tiempo corto para matar microorganismos sin cambiar mucho el sabor.'},
 {a:'alimentos',q:'¿Qué convierte la leche en yogur?',o:['Levaduras de pan','Bacterias lácticas','Vinagre','Sal'],k:1,x:'Bacterias lácticas como Lactobacillus fermentan el azúcar de la leche.'},
 {a:'alimentos',q:'¿A qué temperatura máxima debe estar un refrigerador para conservar alimentos?',o:['4 °C','10 °C','15 °C','0 °C exactos'],k:0,x:'A 4 °C o menos las bacterias crecen muy lento.'},
 {a:'administracion',q:'Vendes en $100 algo que te costó $60. ¿Cuál es tu margen de ganancia sobre la venta?',o:['60%','40%','160%','30%'],k:1,x:'Ganas $40 de cada $100 vendidos: 40%.'},
 {a:'administracion',q:'¿Qué significan las siglas FODA?',o:['Finanzas, Operación, Dirección, Administración','Fortalezas, Oportunidades, Debilidades, Amenazas','Fondos, Obligaciones, Deudas, Activos','Fuerza, Orden, Disciplina, Acción'],k:1,x:'Es la herramienta clásica para analizar una empresa por dentro y por fuera.'},
 {a:'administracion',q:'¿Qué es el punto de equilibrio?',o:['Cuando ganas el doble','Cuando los ingresos igualan a los costos totales','Cuando no tienes deudas','Cuando vendes todo el inventario'],k:1,x:'No ganas ni pierdes: a partir de ahí cada venta ya es ganancia.'},
 {a:'general',q:'Si me nombras, desaparezco. ¿Qué soy?',o:['Un secreto','El silencio','Una sombra','El aire'],k:1,x:'En cuanto dices "silencio", ya no hay silencio.'},
 {a:'general',q:'Un ladrillo pesa 1 kg más medio ladrillo. ¿Cuánto pesa el ladrillo?',o:['1.5 kg','2 kg','1 kg','3 kg'],k:1,x:'Si medio ladrillo pesa 1 kg, el ladrillo completo pesa 2 kg.'},
 {a:'general',q:'¿Cuántos meses del año tienen 28 días?',o:['1','2','6','12'],k:3,x:'¡Todos! Los 12 meses tienen por lo menos 28 días.'}];

// Bolsa: precios de juego (no reales), empresas reales
const STOCKS=[
 {t:'AAPL',n:'Apple',e:'🍎',d:'iPhone, Mac',p:200},
 {t:'NVDA',n:'NVIDIA',e:'🧠',d:'Chips para IA',p:150},
 {t:'TSLA',n:'Tesla',e:'⚡',d:'Autos eléctricos',p:250},
 {t:'KO',n:'Coca-Cola',e:'🥤',d:'Refrescos',p:60},
 {t:'BIMBO',n:'Grupo Bimbo',e:'🍞',d:'Pan y galletas',p:70},
 {t:'AMZN',n:'Amazon',e:'📦',d:'Tienda en línea',p:180},
 {t:'NFLX',n:'Netflix',e:'🎬',d:'Series y películas',p:300},
 {t:'NTDO',n:'Nintendo',e:'🍄',d:'Videojuegos',p:90}];
const NEWS=[
 {h:'NVIDIA vende una cantidad récord de chips para inteligencia artificial',fx:{NVDA:18},x:'Más ventas = más ganancias. Los inversionistas quieren tener una parte de esa empresa y la acción sube.'},
 {h:'Tesla vende menos autos que el año pasado… pero los analistas esperaban algo mucho peor',fx:{TSLA:8},x:'Truco: la bolsa se mueve por EXPECTATIVAS. Era mala noticia, pero menos mala de lo esperado, y la acción sube.'},
 {h:'Apple venderá menos iPhones este año, pero cada uno más caro y con más ganancia',fx:{AAPL:6},x:'Vender menos no siempre es malo: si ganas más por cada uno, la ganancia total puede crecer.'},
 {h:'Ola de calor histórica en todo el país',fx:{KO:10},x:'Con calor la gente toma más refrescos. Coca-Cola vende más.'},
 {h:'El precio del trigo sube 40% en todo el mundo',fx:{BIMBO:-12},x:'El trigo es la materia prima del pan. A Bimbo le cuesta más hacer cada pan y gana menos.'},
 {h:'Netflix pierde 2 millones de suscriptores en un trimestre',fx:{NFLX:-20},x:'Menos clientes que pagan cada mes = menos ingresos. La acción cae fuerte.'},
 {h:'Amazon abre 5 centros de envío en México: entregas en 1 día',fx:{AMZN:9},x:'Entregas más rápidas atraen más compradores y más ventas futuras.'},
 {h:'El nuevo juego de Mario se agota en 2 días',fx:{NTDO:15},x:'Un éxito de ventas = más ganancias para Nintendo.'},
 {h:'Hackeo masivo: roban datos de clientes de Amazon',fx:{AMZN:-10},x:'Pierde confianza de los clientes y puede pagar multas. La acción baja.'},
 {h:'Escasez de chips en todo el mundo',fx:{NVDA:6,TSLA:-8,AAPL:-5,NTDO:-6},x:'Al que FABRICA chips le conviene (los vende más caros). A los que los COMPRAN para sus productos, no.'},
 {h:'Coca-Cola anuncia que repartirá más dividendos',fx:{KO:6},x:'Dividendo = parte de la ganancia que la empresa reparte a sus accionistas. Más dividendo, más gente quiere la acción.'},
 {h:'Rumor: Apple quiere comprar Netflix',fx:{NFLX:25,AAPL:-3},x:'Cuando una empresa compra a otra, suele pagar más que su precio. La comprada sube; la compradora baja un poco porque gastará mucho.'},
 {h:'Tesla llama a revisión 300,000 autos por una falla en los frenos',fx:{TSLA:-12},x:'Arreglar autos cuesta mucho dinero y daña su imagen.'},
 {h:'Bimbo compra una panificadora en Europa',fx:{BIMBO:6},x:'Crecer a otros países = más ventas en el futuro.'},
 {h:'Nintendo retrasa un año su juego más esperado',fx:{NTDO:-10},x:'Las ventas que se esperaban este año se van al siguiente.'},
 {h:'Suben las tasas de interés: pedir prestado sale más caro',fx:{TSLA:-6,AMZN:-4,NFLX:-4},x:'Con tasas altas, la gente compra menos a crédito y las empresas que crecen con deuda sufren. Las de productos básicos casi no se mueven.'}];

const ENV=[
 {id:'plus40',e:'💰',t:'+40 fichas',d:'El banco les regala 40 fichas.'},
 {id:'steal25',e:'🦹',t:'Roba 25',d:'Le quitan 25 fichas al otro equipo.'},
 {id:'x15',e:'🚀',t:'Fichas ×1.5',d:'Sus fichas crecen 50% (máximo +60).'},
 {id:'half',e:'💥',t:'Pierden la mitad',d:'Se les va la mitad de sus fichas (máximo 50).'},
 {id:'empty',e:'🕸️',t:'Sobre vacío',d:'No hay nada. Pagaron por aire.'},
 {id:'robin',e:'🏹',t:'Robin Hood',d:'El equipo con más fichas le da 20 al otro.'},
 {id:'x2back',e:'🃏',t:'Comodín de regreso',d:'Recuperan su comodín x2 (o +15 si no lo habían usado).'},
 {id:'bomb',e:'🧨',t:'Bomba',d:'Pierden 30 fichas.'},
 {id:'roul',e:'🎲',t:'Ruleta',d:'50% de ganar 50 fichas, 50% de perder 25.'}];


