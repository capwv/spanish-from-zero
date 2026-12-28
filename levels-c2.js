var CURRICULUM = window.CURRICULUM || [];
window.CURRICULUM = CURRICULUM;
CURRICULUM.push(
{
 "id": "c2-conectores",
 "level": "C2",
 "skill": "core",
 "nav": "روابط الخطاب المتقدمة",
 "title": "روابط الخطاب: من sin embargo لـ a menos que",
 "subtitle": "الروابط اللي بتبني الحجة، وكل واحد بسجل ومكان نحوي",
 "blocks": [
  { "type": "p", "text": "في C2 المشكلة مش إنك تعرف الرابط، هي إنك تختار الرابط اللي بيقول العلاقة الصح: تعارض، نتيجة، إضافة، شرط، أو تنازل. وكل واحد له سجل: بعضها كتابي بحت، وبعضها مقبول في الكلام." },
  { "type": "h", "text": "التعارض والتنازل" },
  { "type": "table", "head": ["الرابط", "المعنى", "مثال"], "rows": [
   ["sin embargo", "لكن مع ذلك (كتابي)", "El plan era caro; sin embargo, lo aprobaron."],
   ["no obstante", "برغم ذلك (أكثر رسمية)", "No obstante, la decisión sigue en pie."],
   ["en cambio", "في المقابل", "Él es tímido; en cambio, su hermano no para de hablar."],
   ["por el contrario", "على العكس", "No bajó; por el contrario, subió un 5%."],
   ["aunque + indicativo", "مع إن (واقعة مؤكدة)", "Aunque llueve, salimos."],
   ["aunque + subjuntivo", "حتى لو (احتمال)", "Aunque llueva, saldremos."],
   ["por más que + subjuntivo", "مهما", "Por más que lo intento, no lo entiendo."]
  ]},
  { "type": "h", "text": "النتيجة والسبب" },
  { "type": "ex", "items": [
   ["por consiguiente / por lo tanto", "بالتالي (نتيجة مباشرة، كتابي)"],
   ["de ahí que + subjuntivo", "ومن هنا إن (نتيجة مع subjuntivo)"],
   ["dado que / puesto que", "بما إن (سبب معلوم)"],
   ["en la medida en que", "بقدر ما / من حيث إن"],
   ["ya que", "بما إن (سبب، مقبول في الكلام)"]
  ]},
  { "type": "h", "text": "الشرط والغرض" },
  { "type": "table", "head": ["الرابط", "المعنى", "المزاج"], "rows": [
   ["siempre que", "بشرط أن", "+ subjuntivo"],
   ["a menos que", "إلا إذا", "+ subjuntivo"],
   ["con tal de que", "بشرط إن", "+ subjuntivo"],
   ["en caso de que", "في حال", "+ subjuntivo"],
   ["a fin de que / para que", "عشان", "+ subjuntivo"],
   ["de modo que", "بحيث / فـ", "+ indicativo (نتيجة) أو subjuntivo (غرض)"]
  ]},
  { "type": "h", "text": "الإضافة والترتيب" },
  { "type": "ex", "items": [
   ["asimismo", "كذلك (كتابي رسمي)"],
   ["por añadidura", "زيادة على ذلك"],
   ["en primer lugar / en segundo lugar", "أولًا / ثانيًا"],
   ["por último / en suma", "أخيرًا / في المجمل"],
   ["de hecho", "في الحقيقة (تصحيح أو توكيد)"]
  ]},
  { "type": "note", "text": "قاعدة المزاج: بعد a menos que وsiempre que وcon tal de que وen caso de que وpara que الفعل دايمًا subjuntivo. وبعد por consiguiente وsin embargo وno obstante الجملة عادية (indicativo)، لأنها ظروف مش حروف ربط. الغلط الأشهر: «a menos que vienes» — الصح a menos que vengas." }
 ],
 "quiz": [
  { "q": "«___ que llueva, saldremos.» — يعني حتى لو شتت", "options": [{ "text": "Aunque" }, { "text": "Por consiguiente" }, { "text": "Sin embargo" }, { "text": "De ahí" }], "answer": 0, "explain": "aunque + subjuntivo = حتى لو (احتمال). aunque + indicativo = مع إن (واقعة)." },
  { "q": "«A menos que ___ (venir) tú, no empiezo.»", "options": [{ "text": "vienes" }, { "text": "vengas" }, { "text": "vendrás" }, { "text": "vinieras" }], "answer": 1, "explain": "a menos que + subjuntivo دايمًا: vengas." },
  { "q": "«El plan era caro; ___, lo aprobaron.»", "options": [{ "text": "por consiguiente" }, { "text": "sin embargo" }, { "text": "de ahí que" }, { "text": "a fin de que" }], "answer": 1, "explain": "تعارض بين الغلاء والموافقة: sin embargo (أو no obstante)." },
  { "q": "«No bajó; ___, subió un 5%.» — يعني على العكس", "options": [{ "text": "por el contrario" }, { "text": "asimismo" }, { "text": "puesto que" }, { "text": "en caso de que" }], "answer": 0, "explain": "por el contrario = على العكس تمامًا." },
  { "q": "«___ que + subjuntivo» بمعنى «ومن هنا إن»", "options": [{ "text": "De ahí" }, { "text": "Dado" }, { "text": "Siempre" }, { "text": "A fin" }], "answer": 0, "explain": "de ahí que + subjuntivo = نتيجة مستنتجة: De ahí que no quiera venir." },
  { "q": "أنهي جملة فيها غلط في المزاج؟", "options": [{ "text": "Siempre que llegues temprano, avísame." }, { "text": "Con tal de que estudies, aprobarás." }, { "text": "En caso de que vienes, avísame." }, { "text": "Por más que lo intente, no puedo." }], "answer": 2, "explain": "en caso de que + subjuntivo: vengas، مش vienes." }
 ],
 "exercises": [
  { "task": "اختار الرابط المناسب لكل فراغ: sin embargo / por consiguiente / a menos que / asimismo / dado que.", "hint": "حدد العلاقة: تعارض، نتيجة، شرط سلبي، إضافة، ولا سبب معلوم؟", "code": "1) La empresa creció un 20%; ___, contrató a diez personas. → por consiguiente\n2) El proyecto estaba aprobado; ___, nadie quería financiarlo. → sin embargo\n3) ___ que no llegues tarde, podemos empezar a las ocho. → A menos\n4) El informe es incompleto; ___, faltan datos del último trimestre. → asimismo\n5) ___ que la demanda bajó, redujeron la producción. → Dado", "why": "كل رابط بيحمل علاقة منطقية مختلفة، والاختيار الغلط بيغيّر معنى الحجة." },
  { "task": "أعد كتابة الجمل دي بأسلوب كتابي راقٍ باستخدام روابط متقدمة.", "hint": "استبدل الروابط البسيطة (pero, porque, si) بالروابط الرسمية المناسبة.", "code": "1) El precio subió, pero la demanda no bajó.\n→ El precio subió; no obstante, la demanda no bajó.\n2) No vamos a firmar porque faltan datos.\n→ No vamos a firmar, dado que faltan datos.\n3) Te ayudo si me lo pides.\n→ Te ayudo siempre que me lo pidas.\n4) Llegó tarde, así que perdimos el tren.\n→ Llegó tarde; por consiguiente, perdimos el tren.", "why": "التحويل بيرفع السجل من الكلام العادي للكتابة التحليلية من غير ما يغيّر المعنى." }
 ]
},
{
 "id": "c2-nominal",
 "level": "C2",
 "skill": "core",
 "nav": "الأسلوب الاسمي والرسمي",
 "title": "الأسلوب الاسمي: إمتى تحوّل الفعل لاسم وإمتى لأ",
 "subtitle": "estilo nominal مقابل estilo verbal — ولغة التقارير الرسمية",
 "blocks": [
  { "type": "p", "text": "الكتابة الرسمية في الإسباني بتحوّل الأفعال لأسماء: «se procedió a la clausura» بدل «se cerró». ده اسمه estilo nominal، وهو مطلوب في التقارير والعقود، لكنه بيقتل النص لو زاد. مهارة C2 إنك تعرف تعمل الاتنين وتختار." },
  { "type": "h", "text": "التحويل: فعل → اسم" },
  { "type": "table", "head": ["الفعل", "الاسم", "مثال رسمي"], "rows": [
   ["cerrar", "el cierre / la clausura", "Se procedió al cierre de la sucursal."],
   ["aumentar", "el aumento", "Se registró un aumento de la demanda."],
   ["analizar", "el análisis", "Se llevó a cabo el análisis de los datos."],
   ["decidir", "la decisión", "La decisión fue adoptada por unanimidad."],
   ["realizar", "la realización", "La realización del proyecto duró dos años."],
   ["mejorar", "la mejora", "Se observó una mejora significativa."]
  ]},
  { "type": "h", "text": "أفعال-حشو شائعة في الأسلوب الرسمي" },
  { "type": "ex", "items": [
   ["llevar a cabo", "ينفّذ (بدل hacer)"],
   ["proceder a", "يشرع في (بدل empezar)"],
   ["poner en marcha", "يشغّل / يطلق"],
   ["hacer entrega de", "يسلّم (بدل entregar)"],
   ["dar cumplimiento a", "ينفّذ التزامًا (لغة قانونية)"],
   ["efectuar / realizar", "يقوم بـ (بدل hacer)"]
  ]},
  { "type": "h", "text": "نفس الجملة بأسلوبين" },
  { "type": "table", "head": ["أسلوب اسمي (رسمي)", "أسلوب فعلي (واضح)"], "rows": [
   ["Se procedió a la clausura de la sucursal.", "Se cerró la sucursal."],
   ["Se llevó a cabo el análisis de los resultados.", "Se analizaron los resultados."],
   ["La decisión fue adoptada tras la evaluación de las propuestas.", "Decidieron después de evaluar las propuestas."],
   ["Se efectuó la entrega de la documentación.", "Se entregó la documentación."]
  ]},
  { "type": "h", "text": "إمتى تستخدمه وإمتى تتجنبه" },
  { "type": "list", "items": [
   "استخدمه: في تقرير رسمي، عقد، بيان صحفي، أو لما الفاعل مش مهم أو مش معروف",
   "تجنبه: في الشرح والتعليم والمقال الرأي — بيبعد القارئ ويخفي مين اللي عمل إيه",
   "علامة الخطر: جملة فيها أكتر من اسمين مشتقين من أفعال + فعل واحد بس (fue, se realizó, se procedió)",
   "الحل: ارجع الفعل، وحدد الفاعل، وقصّر الجملة"
  ]},
  { "type": "note", "text": "خد بالك: الأسلوب الاسمي بيميل لإخفاء المسؤولية. «Se cometieron errores» مش بتقول مين غلط، و«el equipo cometió errores» بتقول. في التقرير اللي بيطلب مساءلة، الفاعل لازم يبان." }
 ],
 "quiz": [
  { "q": "«Se procedió a la clausura de la sucursal» بالأسلوب الفعلي؟", "options": [{ "text": "Se cerró la sucursal." }, { "text": "La sucursal fue cerrada por alguien." }, { "text": "Se procede a cerrar." }, { "text": "Hay clausura de sucursal." }], "answer": 0, "explain": "الاسم clausura بيرجع فعل: cerró. الجملة أقصر وأوضح." },
  { "q": "أنهي تعبير من أفعال الحشو الرسمية؟", "options": [{ "text": "llevar a cabo" }, { "text": "hacer" }, { "text": "cerrar" }, { "text": "decir" }], "answer": 0, "explain": "llevar a cabo = ينفّذ، بديل رسمي لـ hacer." },
  { "q": "إمتى الأسلوب الاسمي مناسب؟", "options": [{ "text": "في شرح درس" }, { "text": "في تقرير رسمي أو عقد" }, { "text": "في محادثة مع صاحب" }, { "text": "في قصة قصيرة" }], "answer": 1, "explain": "الأسلوب الاسمي بيخصّ الكتابة الرسمية والإدارية." },
  { "q": "«Se cometieron errores» فيها مشكلة إيه؟", "options": [{ "text": "مفيش مشكلة" }, { "text": "بتخفي مين اللي غلط" }, { "text": "الزمن غلط" }, { "text": "الـ participio غلط" }], "answer": 1, "explain": "المجهول من غير فاعل بيشيل المسؤولية، وده مطلوب تجنبه في تقرير مساءلة." },
  { "q": "أنهي جملة أسلوبها فعلي واضح؟", "options": [{ "text": "Se llevó a cabo el análisis de los resultados." }, { "text": "Se analizaron los resultados." }, { "text": "Se procedió al análisis." }, { "text": "Se efectuó el análisis." }], "answer": 1, "explain": "الفعل analizaron مباشر، من غير اسم مشتق ولا حشو." },
  { "q": "علامة خطر الأسلوب الاسمي الزايد؟", "options": [{ "text": "جملة فيها فعلين" }, { "text": "جملة فيها أسماء مشتقة كتير وفعل واحد" }, { "text": "جملة فيها صفة" }, { "text": "جملة فيها رابط" }], "answer": 1, "explain": "تراكم الأسماء المشتقة مع فعل واحد = جملة ثقيلة ومبهمة." }
 ],
 "exercises": [
  { "task": "حوّل الجمل الرسمية دي لأسلوب فعلي واضح.", "hint": "شيل الاسم المشتق، رجّع الفعل، وحدد الفاعل لو معروف.", "code": "1) Se llevó a cabo la revisión de los contratos. → Se revisaron los contratos.\n2) La decisión fue adoptada por el comité. → El comité tomó la decisión.\n3) Se efectuó la entrega de la documentación al cliente. → Se entregó la documentación al cliente.\n4) Se procedió a la apertura de las urnas. → Se abrieron las urnas.", "why": "كل اسم مشتق بيتحول لفعل، والجملة بتقصر وتوضح من غير ما تفقد رسميتها." },
  { "task": "حوّل الفقرتين دول لأسلوب رسمي مناسب لتقرير.", "hint": "استخدم se + فعل، أو الأسماء الرسمية (el cierre، el aumento)، وأفعال مثل efectuar / proceder a.", "code": "1) Cerramos dos sucursales y subimos los precios.\n→ Se procedió al cierre de dos sucursales y se efectuó un aumento de precios.\n2) Analizamos los datos y decidimos cambiar el plan.\n→ Se llevó a cabo el análisis de los datos, tras lo cual se adoptó la decisión de modificar el plan.", "why": "الأسلوب الرسمي مش كلام متكلف: هو اختيار بين الفعل والاسم حسب الجمهور والغرض." }
 ]
},
{
 "id": "c2-matices",
 "level": "C2",
 "skill": "core",
 "nav": "الفروق الدقيقة والتلطيف",
 "title": "الفروق الدقيقة: التصغير، السخرية، والتلطيف",
 "subtitle": "diminutivos، ironía، وhedges — إزاي تقول الحاجة من غير ما تقولها صريحة",
 "blocks": [
  { "type": "p", "text": "في C2 الكلمة الصح مش كفاية: لازم كمان تحدد موقفك منها. الإسباني بيعمل ده بالتصغير (diminutivo)، وبالتلطيف (atenuación)، وبالسخرية اللي بتفهم من السياق مش من الكلمات." },
  { "type": "h", "text": "التصغير: مش تصغير حقيقي" },
  { "type": "table", "head": ["الصيغة", "الوظيفة", "مثال"], "rows": [
   ["-ito / -ita", "تلطيف أو حنية", "Espérame un momentito. = استنيني لحظة صغيرة"],
   ["-illo / -illa", "تقليل أو تحقير خفيف", "Fue una cosilla sin importancia."],
   ["-ico (مناطق)", "تلطيف محلي", "Un ratito، في كوبا وكولومبيا بشكل خاص"],
   ["-azo", "تكبير أو ضربة", "Fue un golazo. = هدف جامد — un portazo = ضربة باب"]
  ]},
  { "type": "h", "text": "التلطيف (atenuación)" },
  { "type": "ex", "items": [
   ["En cierto modo, tienes razón.", "بمعنى ما، إنت صح"],
   ["Hasta cierto punto, estoy de acuerdo.", "لحد درجة، أنا موافق"],
   ["Digamos que la situación es complicada.", "خلينا نقول إن الموقف معقد"],
   ["No es que sea malo, pero…", "مش إنه وحش، بس…"],
   ["Me parece que no es del todo correcto.", "أظن إنه مش صح تمامًا"],
   ["Quizá deberías revisarlo otra vez.", "ممكن تراجعه تاني (نصيحة ملطفة)"]
  ]},
  { "type": "h", "text": "السخرية (ironía)" },
  { "type": "ex", "items": [
   ["¡Qué puntualidad la tuya! (وصل متأخر ساعة)", "سخرية: إنت بالظبط عكس كده"],
   ["¡Vaya idea genial! (الفكرة فشلت)", "سخرية على فكرة سيئة"],
   ["Sí, seguro… (بشك)", "أيوه طبعًا… (مش مقتنع)"],
   ["No es que seas el mejor cocinero del mundo, pero…", "سخرية ناعمة قبل النقد"],
   ["Con lo bien que te salió todo… (وكل حاجة فشلت)", "سخرية على فشل واضح"]
  ]},
  { "type": "h", "text": "الفرق بين التلطيف والمجاملة الكاذبة" },
  { "type": "p", "text": "التلطيف بيقول الحقيقة بدرجة أقل حدة، والمجاملة الكاذبة بتخفيها. في العمل، التلطيف مقبول ومطلوب: `Me parece que hay un pequeño error en la cifra` أفضل من `La cifra está mal`. لكن لو القرار مبني على الرقم، لازم تقول إن الرقم غلط صريح." },
  { "type": "note", "text": "خد بالك من التصغير مع الأرقام والوقت: `ahorita` في المكسيك معناها دلوقتي، وفي إسبانيا معناها بعد شوية — والفرق ده بيسبب سوء فهم حقيقي. وكذلك `luego` قد تعني بعد قليل أو بعد ساعة حسب البلد." }
 ],
 "quiz": [
  { "q": "«Espérame un momentito» — وظيفة التصغير هنا؟", "options": [{ "text": "تحقير" }, { "text": "تلطيف" }, { "text": "تكبير" }, { "text": "سخرية" }], "answer": 1, "explain": "التصغير هنا بيلطف الطلب، مش بيصغر الوقت حرفيًا." },
  { "q": "«Hasta cierto punto, estoy de acuerdo» معناها؟", "options": [{ "text": "موافق تمامًا" }, { "text": "موافق لحد درجة" }, { "text": "مش موافق خالص" }, { "text": "مش مهتم" }], "answer": 1, "explain": "ده تلطيف: موافقة جزئية من غير رفض صريح." },
  { "q": "«¡Qué puntualidad la tuya!» قالها لواحد وصل متأخر — المقصود؟", "options": [{ "text": "مدح حقيقي" }, { "text": "سخرية" }, { "text": "سؤال" }, { "text": "تحية" }], "answer": 1, "explain": "السخرية بتيجي من التعارض بين الكلام والموقف." },
  { "q": "أنهي تعبير تلطيف قبل نقد؟", "options": [{ "text": "Estás equivocado." }, { "text": "No es que seas malo, pero…" }, { "text": "Eso es un desastre." }, { "text": "No tienes ni idea." }], "answer": 1, "explain": "الصيغة دي بتمهد للنقد وتخفف وقعه." },
  { "q": "«Me parece que hay un pequeño error en la cifra» أفضل من إيه في سياق عمل؟", "options": [{ "text": "La cifra está mal." }, { "text": "La cifra es correcta." }, { "text": "No hay cifra." }, { "text": "La cifra es perfecta." }], "answer": 0, "explain": "التلطيف بيقول نفس المعنى بنبرة أقل مواجهة، وهو المطلوب في الشغل." },
  { "q": "«ahorita» في المكسيك مقابل إسبانيا؟", "options": [{ "text": "نفس المعنى بالظبط" }, { "text": "المكسيك: دلوقتي — إسبانيا: بعد شوية" }, { "text": "المكسيك: بعد شوية — إسبانيا: دلوقتي" }, { "text": "مش مستخدمة في إسبانيا" }], "answer": 1, "explain": "الاختلاف الإقليمي حقيقي وبيسبب سوء فهم في المواعيد." }
 ],
 "exercises": [
  { "task": "لطّف الجمل دي لتناسب اجتماع عمل، من غير ما تفقد المعنى.", "hint": "استخدم me parece que، en cierto modo، quizá، أو تصغير خفيف.", "code": "1) Tu informe está mal. → Me parece que el informe necesita otra revisión.\n2) Llegaste tarde otra vez. → Quizá podríamos revisar los horarios; hoy llegaste un poco tarde otra vez.\n3) Esta idea no sirve. → En cierto modo, la idea tiene puntos débiles que convendría revisar.\n4) El presupuesto es un desastre. → El presupuesto tiene algunas cifras que no cuadran.", "why": "التلطيف مش مجاملة: بيحافظ على المعلومة ويقلل المواجهة، وده المطلوب في سياق العمل." },
  { "task": "اشرح المعنى الحقيقي للجمل الساخرة دي في سطر.", "hint": "دوّر على التعارض بين الكلام والموقف.", "code": "1) ¡Vaya idea genial! (والفكرة فشلت) → الفكرة كانت سيئة.\n2) Con lo bien que te salió todo… → كل حاجة فشلت.\n3) Sí, seguro que lo hizo a propósito. → مش مقتنع إنه عملها بقصد (سخرية).\n4) No es que seas el mejor cocinero del mundo, pero… → مقدمة سخرية قبل نقد الطبخ.", "why": "السخرية في الإسباني بتفهم من النبرة والسياق؛ في الكتابة الرسمية بتتحول لسوء فهم." }
 ]
},
{
 "id": "c2-perifrasis-avanzada",
 "level": "C2",
 "skill": "core",
 "nav": "أفعال الشروع والانتهاء",
 "title": "Perífrasis avanzadas: بداية الفعل، استمراره، ونهايته",
 "subtitle": "echarse a، ponerse a، acabar por، llegar a، venir a — فروق دقيقة في الجانب",
 "blocks": [
  { "type": "p", "text": "في C2 الفرق بين «بدأ» و«انطلق في» و«انتهى إلى» هو الفرق بين جملة عادية وجملة بتوصف. الأفعال المركبة دي بتحدد شكل الحدث: مفاجئ، متدرج، متكرر، أو نتيجة نهائية." },
  { "type": "h", "text": "بداية الفعل" },
  { "type": "table", "head": ["التركيبة", "الدقة", "مثال"], "rows": [
   ["empezar a + مصدر", "بداية محايدة", "Empezó a llover."],
   ["ponerse a + مصدر", "يبدأ نشاط بإرادة", "Se puso a estudiar a las ocho."],
   ["echarse a + مصدر", "بداية مفاجئة وانفعالية", "Se echó a llorar. = انفجر في البكاء"],
   ["liarse a + مصدر", "بداية سريعة/عشوائية (دارج)", "Se lió a golpes. = ابتدى يضرب"],
   ["romper a + مصدر", "بداية قوية لظاهرة", "Rompió a reír. = انفجر ضحكًا"]
  ]},
  { "type": "h", "text": "الاستمرار والتكرار" },
  { "type": "ex", "items": [
   ["no dejar de + مصدر", "ما بيبطلش — No deja de molestar."],
   ["seguir + gerundio", "لسه بيكمل — Sigue trabajando aquí."],
   ["llevar + مدة + gerundio", "بقاله مدة — Lleva dos horas esperando."],
   ["llevar + مدة + sin + مصدر", "بقاله مدة ما عملش — Lleva un año sin fumar."],
   ["volver a + مصدر", "يعيد — Volvió a llamar."]
  ]},
  { "type": "h", "text": "النهاية والنتيجة" },
  { "type": "table", "head": ["التركيبة", "المعنى الدقيق", "مثال"], "rows": [
   ["acabar por + مصدر", "ينتهي به الأمر إلى", "Acabó por aceptar el puesto."],
   ["acabar + gerundio", "ينتهي وهو في حالة", "Acabó cansado de tanto esperar."],
   ["llegar a + مصدر", "يصل إلى درجة/يتمكن", "Llegó a ser director."],
   ["terminar + gerundio", "ينتهي بفعل مستمر", "Terminó cediendo."],
   ["venir a + مصدر", "يساوي تقريبًا", "Viene a costar cien euros."]
  ]},
  { "type": "h", "text": "أمثلة في سياق واحد" },
  { "type": "ex", "items": [
   ["Se puso a leer el informe, se echó a reír en la segunda página y acabó por llamarme.", "بدأ يقرأ التقرير، انفجر ضحك في الصفحة التانية، وانتهى بإنه اتصل بيا"],
   ["Viene a ser lo mismo, pero suena distinto.", "تقريبًا نفس الحاجة، بس النبرة مختلفة"],
   ["No deja de repetir la misma excusa.", "ما بيبطلش يكرر نفس العذر"],
   ["Lleva tres años sin pisar un gimnasio.", "بقاله تلات سنين ما دخلش جيم"]
  ]},
  { "type": "note", "text": "خد بالك من `venir a` و`llegar a`: الأولى بتحسب تقريب (`viene a costar`)، والتانية بتحكي عن وصول لدرجة (`llegó a ser`). الاتنين مش معناها «جه» و«وصل» الحرفي، وده اللي بيفرق بين مستخدم B2 ومستخدم C2." }
 ],
 "quiz": [
  { "q": "«Se ___ a llorar» — بداية مفاجئة", "options": [{ "text": "puso" }, { "text": "echó" }, { "text": "llegó" }, { "text": "acabó" }], "answer": 1, "explain": "echarse a + مصدر = بداية مفاجئة انفعالية." },
  { "q": "«___ por aceptar el puesto» — انتهى به الأمر", "options": [{ "text": "Acabó" }, { "text": "Echó" }, { "text": "Vino" }, { "text": "Se puso" }], "answer": 0, "explain": "acabar por + مصدر = ينتهي به الأمر إلى." },
  { "q": "«Viene a costar cien euros» معناها؟", "options": [{ "text": "جاي يشتري بـ١٠٠" }, { "text": "تكلفتها حوالي ١٠٠ يورو" }, { "text": "تكلفتها بالظبط ١٠٠" }, { "text": "هتغلى ١٠٠" }], "answer": 1, "explain": "venir a + مصدر = حساب تقريبي." },
  { "q": "«Lleva un año sin fumar» معناها؟", "options": [{ "text": "بقاله سنة بيدخن" }, { "text": "بقاله سنة ما دخنش" }, { "text": "هيبطل السنة الجاية" }, { "text": "بيدخن سنة كل يوم" }], "answer": 1, "explain": "llevar + مدة + sin + مصدر = بقاله مدة ما عملش." },
  { "q": "«Llegó a ser director» معناها؟", "options": [{ "text": "وصل عند المدير" }, { "text": "وصل لدرجة إنه يبقى مدير" }, { "text": "هيبقى مدير" }, { "text": "كان مدير قبل كده" }], "answer": 1, "explain": "llegar a + مصدر = الوصول لدرجة أو إنجاز." },
  { "q": "«No deja de molestar» معناها؟", "options": [{ "text": "بطّل يزعج" }, { "text": "ما بيبطلش يزعج" }, { "text": "هيزعج بعدين" }, { "text": "مش بيزعج خالص" }], "answer": 1, "explain": "no dejar de = استمرار، عكس dejar de (يبطّل)." }
 ],
 "exercises": [
  { "task": "اختار التركيبة الأدق لكل موقف: se echó a / se puso a / acabó por / llegó a / viene a.", "hint": "بداية مفاجئة؟ بداية بإرادة؟ نتيجة نهائية؟ وصول لدرجة؟ حساب تقريبي؟", "code": "1) Al oír la noticia, ___ llorar. → se echó a\n2) Después de mucho insistir, ___ aceptar. → acabó por\n3) ___ estudiar a las ocho y no paró hasta la noche. → Se puso a\n4) El proyecto ___ costar unos veinte mil euros. → viene a\n5) Con los años ___ ser una de las mejores cirujanas del país. → llegó a", "why": "كل تركيبة بتضيف معلومة عن شكل الحدث، ودي الدقة اللي بتفرق في C2." },
  { "task": "أعد كتابة الجمل دي بتركيبة أدق تحفظ نفس المعنى.", "hint": "استخدم no dejar de، llevar... sin، volver a، أو acabar + gerundio.", "code": "1) Repite la misma pregunta una y otra vez.\n→ No deja de repetir la misma pregunta.\n2) Hace dos años que no viaja en avión.\n→ Lleva dos años sin viajar en avión.\n3) Llamó otra vez esta mañana.\n→ Volvió a llamar esta mañana.\n4) Al final se quedó dormido en el sofá.\n→ Acabó durmiéndose en el sofá.", "why": "التركيبات دي بتختصر جمل كاملة وبتدي نبرة أدق من الزمن البسيط." }
 ]
},
{
 "id": "c2-correlaciones",
 "level": "C2",
 "skill": "core",
 "nav": "التراكيب المترابطة",
 "title": "التراكيب المترابطة: cuanto más… más، tal… cual، bien… bien",
 "subtitle": "روابط بتيجي في أزواج وبتخلق إيقاع وحجة",
 "blocks": [
  { "type": "p", "text": "في C2 بتستخدم تراكيب بتيجي في أزواج: كل شق بيعتمد على التاني. دي مش روابط عادية، هي هياكل بتخلق إيقاع في الجملة وتوازن بين فكرتين، وبتظهر كتير في المقال التحليلي والخطاب." },
  { "type": "h", "text": "التناسب: cuanto más… más" },
  { "type": "table", "head": ["التركيب", "المعنى", "مثال"], "rows": [
   ["cuanto más… más", "كل ما زاد… زاد", "Cuanto más estudias, más aprendes."],
   ["cuanto menos… menos", "كل ما قل… قل", "Cuanto menos duermes, menos rindes."],
   ["cuanto más… menos", "كل ما زاد… قل", "Cuanto más habla, menos dice."],
   ["mientras más… más (لاتيني)", "نفس المعنى، شائع في أمريكا", "Mientras más lo pienso, más me convenzo."]
  ]},
  { "type": "h", "text": "المقابلة والتماثل" },
  { "type": "ex", "items": [
   ["tal… cual", "كما… كذلك — Tal padre, cual hijo."],
   ["tanto… como", "بقدر ما / مثل ما — Tanto tú como yo lo sabíamos."],
   ["no solo… sino también", "مش بس… كمان — No solo estudia, sino que también trabaja."],
   ["ni… ni", "لا… ولا — Ni come ni deja comer."],
   ["bien… bien", "إما… أو — Bien por teléfono, bien por correo."],
   ["ora… ora", "تارة… وتارة — Ora ríe, ora llora."],
   ["sea… sea", "سواء… أو — Sea hoy, sea mañana."]
  ]},
  { "type": "h", "text": "الشرط المترابط" },
  { "type": "ex", "items": [
   ["cuanto más… más + subjuntivo في الشق الأول", "Cuanto más lo pienses, peor será. (الشق الأول subjuntivo، والتاني مستقبل)"],
   ["si… entonces", "لو… يبقى — Si tú lo dices, entonces será verdad."],
   ["a más… más (نادرة/أدبية)", "A más dinero, más problemas. = كل ما زاد الفلوس زادت المشاكل"]
  ]},
  { "type": "note", "text": "التراكيب دي بتحتاج توازن نحوي: لو بدأت بفعل، اقفل بفعل؛ ولو بدأت باسم، اقفل باسم. «Cuanto más estudias, más aprendes» متوازنة، لكن «Cuanto más estudias, el aprendizaje es mayor» مكسورة إيقاعيًا. وده الفرق بين جملة صحيحة وجملة C2." }
 ],
 "quiz": [
  { "q": "«___ más estudias, más aprendes.»", "options": [{ "text": "Cuanto" }, { "text": "Tanto" }, { "text": "Tal" }, { "text": "Bien" }], "answer": 0, "explain": "cuanto más… más = كل ما زاد… زاد." },
  { "q": "«Cuanto más habla, ___ dice.»", "options": [{ "text": "más" }, { "text": "menos" }, { "text": "tanto" }, { "text": "tan" }], "answer": 1, "explain": "التناسب العكسي: كل ما زاد كلامه قلّ معناه." },
  { "q": "«___ padre, cual hijo» — المثل", "options": [{ "text": "Tal" }, { "text": "Tanto" }, { "text": "Cuanto" }, { "text": "Ni" }], "answer": 0, "explain": "tal… cual = كما… كذلك، تركيب مثلي ثابت." },
  { "q": "«Bien por teléfono, ___ por correo.»", "options": [{ "text": "bien" }, { "text": "ora" }, { "text": "ni" }, { "text": "sea" }], "answer": 0, "explain": "bien… bien = إما… أو، بتكرار bien." },
  { "q": "«Ni come ___ deja comer.»", "options": [{ "text": "ni" }, { "text": "o" }, { "text": "tampoco" }, { "text": "sino" }], "answer": 0, "explain": "ni… ni = لا… ولا، والثانية بتتكرر." },
  { "q": "«No solo estudia, ___ que también trabaja.»", "options": [{ "text": "pero" }, { "text": "sino" }, { "text": "ni" }, { "text": "tal" }], "answer": 1, "explain": "no solo… sino (que) también = مش بس… كمان." }
 ],
 "exercises": [
  { "task": "أكمل التراكيب المترابطة دي بالشق الناقص.", "hint": "حافظ على التوازن: فعل مع فعل، واسم مع اسم.", "code": "1) Cuanto más practicas, ___ (mejor) hablas. → mejor\n2) Tal como lo planeamos, ___ salió. → así (tal… así) / cual\n3) No solo llegó tarde, ___ que ni se disculpó. → sino\n4) Ora llueve, ___ hace sol. → ora\n5) Sea hoy ___ mañana, te aviso. → sea", "why": "التراكيب دي بتشتغل بالتوازي؛ كسر التوازن بيكسر الجملة حتى لو كل كلمة صح." },
  { "task": "اكتب فقرة قصيرة عن المذاكرة فيها cuanto más… más، وni… ni، وno solo… sino también.", "hint": "ابدأ بجملة تناسب، وبعدين نفي مزدوج، واقفل بالإضافة.", "code": "Cuanto más tiempo dedico a repasar, más seguro me siento en el examen. Pero no sirve solo leer: ni memorizar sin entender ni estudiar sin descansar funcionan a largo plazo. No solo repaso la teoría, sino que también resuelvo ejercicios nuevos cada semana.", "why": "التلات تراكيب مع بعض بيدّوا الفقرة إيقاع وحجة، وده أسلوب C2 الحقيقي." }
 ]
},
{
 "id": "c2-participios",
 "level": "C2",
 "skill": "core",
 "nav": "التراكيب المطلقة بالمفعول",
 "title": "التراكيب المطلقة: terminada la reunión، visto lo visto",
 "subtitle": "participio + اسم من غير حرف ربط — أسلوب الصحافة والتقارير",
 "blocks": [
  { "type": "p", "text": "في الكتابة الراقية بتلاقي جمل بتبدأ بـ participio + اسم من غير حرف ربط: «Terminada la reunión, nos fuimos». ده اسمه construcción absoluta، وهو بيختصر جملة كاملة (بعد ما خلص الاجتماع) في تلات كلمات." },
  { "type": "h", "text": "الشكل الأساسي" },
  { "type": "list", "items": [
   "participio + فاعل + جملة رئيسية: `Terminada la reunión, salimos.` = بعد ما خلص الاجتماع، خرجنا",
   "الـ participio بيتطابق مع الاسم اللي بعده: `Aprobadas las cuentas, se levantó la sesión.`",
   "بيشتغل مع المبني للمجهول الضمني: الفعل اللي اتحول لـ participio فاعله مش مذكور",
   "التوقيت: لو participio من فعل تام، الحدث الأول بيحصل قبل الرئيسي"
  ]},
  { "type": "h", "text": "تعبيرات ثابتة بتيجي كده" },
  { "type": "table", "head": ["التعبير", "المعنى", "مثال"], "rows": [
   ["visto lo visto", "بعد اللي شفناه", "Visto lo visto, mejor no opinar."],
   ["dicho esto / dicho lo cual", "بعد ما قلنا ده", "Dicho esto, pasemos al siguiente punto."],
   ["una vez + participio", "بعد ما", "Una vez terminado el informe, lo enviamos."],
   ["en vista de + اسم", "بالنظر إلى", "En vista de los resultados, cambiamos el plan."],
   ["a la vista de", "على مرأى/في ضوء", "A la vista de los datos, la hipótesis no se sostiene."],
   ["puesto que + جملة", "بما إن", "Puesto que nadie objetó, seguimos adelante."]
  ]},
  { "type": "h", "text": "بدائل بتعمل نفس الشغل" },
  { "type": "ex", "items": [
   ["con + اسم + participio", "Con la reunión terminada, salimos. (أسلوب قريب)"],
   ["gerundio مركب", "Habiendo terminado la reunión, salimos. (أكثر رسمية)"],
   ["después de + مصدر مركب", "Después de haber terminado la reunión, salimos. (أوضح وأقل رسمية)"],
   ["al + مصدر", "Al terminar la reunión, salimos. (تزامن، مش تسبّق)"]
  ]},
  { "type": "note", "text": "خد بالك من الفرق: `Al terminar la reunión` = وقت ما خلص (تزامن)، و`Terminada la reunión` = بعد ما خلص (تسبّق). والاتنين مش زي `Antes de terminar` (قبل ما يخلص). التلاتة أشكال مختلفة لترتيب زمني مختلف." }
 ],
 "quiz": [
  { "q": "«___ la reunión, salimos.»", "options": [{ "text": "Terminada" }, { "text": "Terminando" }, { "text": "Terminar" }, { "text": "Termina" }], "answer": 0, "explain": "construcción absoluta: participio + اسم + جملة رئيسية." },
  { "q": "«___ lo visto, mejor no opinar.»", "options": [{ "text": "Visto" }, { "text": "Vi" }, { "text": "Viendo" }, { "text": "Ver" }], "answer": 0, "explain": "تعبير ثابت: visto lo visto = بعد اللي شفناه." },
  { "q": "«Aprobadas las cuentas, se levantó la sesión» — الـ participio متطابق مع إيه؟", "options": [{ "text": "se" }, { "text": "las cuentas" }, { "text": "la sesión" }, { "text": "مش متطابق" }], "answer": 1, "explain": "الـ participio بيتطابق مع الاسم اللي بعده: cuentas مؤنث جمع → aprobadas." },
  { "q": "الفرق بين «Al terminar» و«Terminada la reunión»؟", "options": [{ "text": "مفيش فرق" }, { "text": "الأولى تزامن، والتانية تسبّق" }, { "text": "الأولى للماضي والتانية للمستقبل" }, { "text": "التانية غلط" }], "answer": 1, "explain": "al + مصدر = وقت الحدث نفسه؛ participio مطلق = قبل الجملة الرئيسية." },
  { "q": "«Habiendo terminado la reunión, salimos» أسلوبها إيه؟", "options": [{ "text": "gerundio مركب، أكثر رسمية" }, { "text": "خطأ شائع" }, { "text": "أمر" }, { "text": "سؤال" }], "answer": 0, "explain": "gerundio compuesto (habiendo + participio) بديل رسمي للتركيب المطلق." },
  { "q": "«Una vez terminado el informe, lo enviamos» معناها؟", "options": [{ "text": "بنرسله قبل ما نخلصه" }, { "text": "بعد ما خلصنا التقرير بعتناه" }, { "text": "هنرسله بعدين" }, { "text": "التقرير لسه ما خلصش" }], "answer": 1, "explain": "una vez + participio = بعد إتمام الحدث." }
 ],
 "exercises": [
  { "task": "حوّل الجمل دي لتركيب مطلق بـ participio.", "hint": "شيل حرف الربط، حوّل الفعل لـ participio، وحط الاسم بعده.", "code": "1) Después de que se aprobara el presupuesto, empezamos las obras.\n→ Aprobado el presupuesto, empezamos las obras.\n2) Una vez que terminamos la presentación, salimos a cenar.\n→ Terminada la presentación, salimos a cenar.\n3) Después de que se firmó el contrato, nos estrechamos la mano.\n→ Firmado el contrato, nos estrechamos la mano.", "why": "التركيب المطلق بيختصر جملة كاملة ويحافظ على التسلسل الزمني." },
  { "task": "اكتب فقرة تقرير قصيرة (٣ جمل) فيها تركيب مطلق واحد وواحد من visto lo visto / dicho esto.", "hint": "ابدأ بالتركيب المطلق، وبعدين استخدم التعبير الثابت للانتقال.", "code": "Terminada la fase de pruebas, el equipo presentó los resultados al comité. Visto lo visto, la decisión de posponer el lanzamiento parece justificada. Dicho esto, conviene fijar una nueva fecha antes de fin de mes.", "why": "الأسلوب ده هو أسلوب التقارير الرسمية: مضغوط، مرتب، وواضح التسلسل." }
 ]
},
{
 "id": "c2-listen",
 "level": "C2",
 "skill": "listening",
 "nav": "استماع: نقاش فلسفي",
 "title": "🎧 استماع: نقاش فلسفي",
 "subtitle": "اسمع نقاش فلسفي بالإسباني",
 "blocks": [
  { "type": "p", "text": "المستوى المتقدم جداً بيتطلب فهم اللغة الأدبية والفلسفية. هنا هتسمع نقاش فلسفي. ركز على الأفكار المجردة والحجج المنطقية." },
  { "type": "dialogue", "lines": [
   { "who": "Filósofo", "en": "La cuestión fundamental de la filosofía es el sentido de la existencia.", "ar": "السؤال الأساسي في الفلسفة هو معنى الوجود." },
   { "who": "Filósofo", "en": "¿Por qué existimos? ¿Cuál es el propósito de nuestra vida?", "ar": "ليه بنوجد؟ إيه هدف حياتنا؟" },
   { "who": "Filósofo", "en": "Los existencialistas sostienen que la existencia precede a la esencia.", "ar": "الوجوديين بيقولوا إن الوجود بيسبق الجوهر." },
   { "who": "Filósofo", "en": "Esto significa que primero existimos y luego definimos quiénes somos.", "ar": "ده معناه إننا بنوجد الأول وبعدين بنحدد مين إحنا." },
   { "who": "Filósofo", "en": "Somos responsables de crear nuestro propio sentido de la vida.", "ar": "إحنا مسؤولين عن خلق معنى حياتنا بنفسنا." },
   { "who": "Filósofo", "en": "La libertad es una carga y un privilegio al mismo tiempo.", "ar": "الحرية عبء وامتياز في نفس الوقت." },
   { "who": "Filósofo", "en": "La angustia existencial surge cuando enfrentamos nuestra libertad absoluta.", "ar": "القلق الوجودي بيظهر لما بنواجه حريتنا المطلقة." },
   { "who": "Filósofo", "en": "Pero también es la fuente de nuestra autenticidad y creatividad.", "ar": "بس ده أيضاً مصدر أصالتنا وإبداعنا." },
   { "who": "Filósofo", "en": "La vida no tiene un sentido intrínseco, debemos dárselo nosotros mismos.", "ar": "الحياة مالهاش معنى جوهري، لازم نحطه إحنا بنفسنا." },
   { "who": "Filósofo", "en": "¿Qué sentido le dan ustedes a su existencia?", "ar": "إنتوا بتحطوا إيه معنى لوجودكم؟" }
  ]},
  { "type": "h", "text": "مصطلحات فلسفية" },
  { "type": "table", "head": ["الإسباني", "العربي"], "rows": [
   ["el sentido de la existencia", "معنى الوجود"],
   ["el propósito", "الهدف"],
   ["los existencialistas", "الوجوديين"],
   ["la existencia precede a la esencia", "الوجود يسبق الجوهر"],
   ["la libertad", "الحرية"],
   ["la angustia existencial", "القلق الوجودي"],
   ["la autenticidad", "الأصالة"],
   ["el sentido intrínseco", "المعنى الجوهري"]
  ]},
  { "type": "speak", "en": "La cuestión fundamental de la filosofía es el sentido de la existencia.", "ar": "السؤال الأساسي في الفلسفة هو معنى الوجود." }
 ],
 "quiz": [
  { "q": "السؤال الأساسي في الفلسفة هو إيه؟", "options": [{ "text": "الوجود" }, { "text": "المعرفة" }, { "text": "الحقيقة" }, { "text": "الجمال" }], "answer": 0, "explain": "el sentido de la existencia = معنى الوجود." },
  { "q": "الوجوديين بيقولوا إيه؟", "options": [{ "text": "الجوهر يسبق الوجود" }, { "text": "الوجود يسبق الجوهر" }, { "text": "الوجود والجوهر متساويين" }, { "text": "لا وجود ولا جوهر" }], "answer": 1, "explain": "la existencia precede a la esencia = الوجود يسبق الجوهر." },
  { "q": "إيه اللي بيظهر لما بنواجه حريتنا المطلقة؟", "options": [{ "text": "السعادة" }, { "text": "القلق الوجودي" }, { "text": "الراحة" }, { "text": "الأمان" }], "answer": 1, "explain": "la angustia existencial = القلق الوجودي." },
  { "q": "الحياة مالهاش معنى إيه؟", "options": [{ "text": "جوهري" }, { "text": "سطحي" }, { "text": "مؤقت" }, { "text": "دائم" }], "answer": 0, "explain": "sentido intrínseco = معنى جوهري." },
  { "q": "إحنا مسؤولين عن إيه؟", "options": [{ "text": "خلق معنى حياتنا" }, { "text": "اتباع التقاليد" }, { "text": "طاعة الآخرين" }, { "text": "الهروب من الواقع" }], "answer": 0, "explain": "crear nuestro propio sentido de la vida = خلق معنى حياتنا بنفسنا." },
  { "q": "الحرية إيه؟", "options": [{ "text": "عبء فقط" }, { "text": "امتياز فقط" }, { "text": "عبء وامتياز" }, { "text": "لا عبء ولا امتياز" }], "answer": 2, "explain": "una carga y un privilegio = عبء وامتياز." }
 ],
 "exercises": [
  { "task": "اسمع النقاش 3 مرات وحاول تفهم الحجج الفلسفية.", "hint": "ركز على الأفكار المجردة والحجج المنطقية.", "code": "Escuchar, reflexionar, argumentar.", "why": "النقاشات الفلسفية تحتاج تفكير عميق." },
  { "task": "اكتب مقال فلسفي قصير عن رأيك في معنى الحياة بالإسباني.", "hint": "استخدم لغة فلسفية وأفكار منظمة.", "code": "La existencia... El sentido... La libertad...", "why": "الكتابة الفلسفية تحتاج لغة دقيقة وأفكار عميقة." }
 ]
}

,
{
 "id": "c2-read",
 "level": "C2",
 "skill": "reading",
 "nav": "قراءة: نص أدبي",
 "title": "📖 قراءة: نص أدبي فيه استعارة ومفارقة",
 "subtitle": "اقرأ نص أدبي قصير والتقط الصور البلاغية والمعنى الضمني",
 "blocks": [
  { "type": "p", "text": "القراءة في C2 هي النص الأدبي: استعارات، مفارقات، ومعنى بين السطور. اقرأ النص مرة للمتعة، ومرة للصور البلاغية." },
  { "type": "p", "text": "El verano en Asiut olía a polvo y a mangos. El calor era un animal que dormía en las calles y no quería irse. Pero por las noches, cuando llegaba el viento, la ciudad respiraba de nuevo. Nos sentábamos en el balcón y contábamos estrellas, como si no hubiera nada más que hacer. Mi abuelo decía que cada estrella era una historia que alguien olvidó contar. Yo no sabía si era verdad, pero me gustaba creerle. Años después, lejos de casa, entendí que el verano no era una estación: era una persona.", "ar": "الصيف في أسيوط كانت ريحته تراب ومانجو. الحر كان حيوان بينام في الشوارع ومش عايز يمشي. بس بالليل، لما الهوا بيوصل، المدينة بتتنفس من جديد. كنا بنقعد على البلكونة ونعد النجوم، كأن مفيش حاجة تانية نعملها. جدي كان بيقول إن كل نجمة هي حكاية حد نسي يحكيها. أنا مكنتش عارف لو ده صح، بس كنت بحب أصدقه. بعد سنين، بعيد عن البيت، فهمت إن الصيف مكانش فصل: كان شخص." },
  { "type": "h", "text": "الصور البلاغية في النص" },
  { "type": "table", "head": ["الصورة", "النوع", "المعنى الضمني"], "rows": [
   ["El calor era un animal", "استعارة", "الحر كائن حي ثقيل وعنيد"],
   ["la ciudad respiraba", "تشخيص", "المدينة بتستريح بالليل زي إنسان"],
   ["cada estrella era una historia", "استعارة", "الحكايات الضايعة محفوظة في السما"],
   ["el verano era una persona", "مفارقة ختامية", "الصيف = الجد نفسه؛ الفصل بقى ذكرى إنسان"]
  ]},
  { "type": "speak", "en": "El calor era un animal que dormía en las calles y no quería irse.", "ar": "الحر كان حيوان بينام في الشوارع ومش عايز يمشي." }
 ],
 "quiz": [
  { "q": "المفارقة الختامية (el verano era una persona) بتقصد:", "options": [{ "text": "الصيف كان إنسان فعلاً" }, { "text": "الصيف ارتبط في ذاكرة الكاتب بجدّه — الفصل بقى رمز لشخص" }, { "text": "الصيف بيتكلم" }], "answer": 1, "explain": "الختام بيكشف إن الحكاية كلها عن الجد مش عن الجو." },
  { "q": "la ciudad respiraba de nuevo نوعه البلاغي:", "options": [{ "text": "تشبيه" }, { "text": "تشخيص (personificación)" }, { "text": "مبالغة" }], "answer": 1, "explain": "المدينة بتتنفس = إعطاء صفة إنسانية لجماد." },
  { "q": "como si no hubiera nada más que hacer — hubiera هنا:", "options": [{ "text": "subjuntivo بعد como si (كأن)" }, { "text": "ماضي عادي" }, { "text": "مستقبل" }], "answer": 0, "explain": "como si + imperfecto de subjuntivo = كأن — تركيبة C2 شهيرة." },
  { "q": "me gustaba creerle معناها:", "options": [{ "text": "كنت بكذبه" }, { "text": "كنت بحب أصدقه (رغم الشك)" }, { "text": "كنت بخاف منه" }], "answer": 1, "explain": "gustar + مصدر هنا بيوصل ميل عاطفي رغم عدم اليقين." }
 ],
 "exercises": [
  { "task": "اكتب بالإسباني: أطروحة النص في جملة، والمفارقة الرئيسية، وتقييمك النقدي في جملة (هل الصورة الأخيرة مقنعة؟ ليه؟).", "hint": "La tesis... / La paradoja... / En mi opinión...", "code": "El texto convierte el verano en memoria del abuelo. La paradoja: una estación que resulta ser una persona. En mi opinión, la imagen final es convincente porque prepara al lector con las estrellas-historias.", "why": "القراءة في C2 بتطلب التقاط المفارقة والتقييم النقدي، مش التلخيص." },
  { "task": "اكتب فقرة أدبية قصيرة (٤-٥ جمل) عن ذكرى من طفولتك، باستخدام استعارة واحدة على الأقل.", "hint": "ابدأ بتفصيل حسي: ريحة، صوت، لون.", "code": "El invierno en mi barrio sonaba a radio vieja. El frío era un invitado que entraba sin permiso por las ventanas. Pero mi abuela ponía el té, y la casa se volvía un abrazo. Todavía hoy, el olor del té me lleva a esa cocina.", "why": "الكتابة الأدبية تمرين متقدم بيجمع كل اللي اتدربت عليه في المسار." }
 ]
},
{
 "id": "c2-write",
 "level": "C2",
 "skill": "writing",
 "nav": "كتابة: التحكم في الأسلوب",
 "title": "✍️ كتابة: نفس الفكرة بأسلوبين",
 "subtitle": "اكتب نفس الرسالة رسمية وودية، واتقن التحكم في الريجستر",
 "blocks": [
  { "type": "p", "text": "قمة الكتابة في المسار هي التحكم في الأسلوب (registro): نفس الفكرة تتقال لمدير بشكل، ولصاحب بشكل تاني. المهارة دي هي اللي بتفرق بين واحد بيعرف لغة وواحد بيتحكم فيها." },
  { "type": "h", "text": "خريطة التحويل" },
  { "type": "table", "head": ["ودي", "رسمي"], "rows": [
   ["Hola Carlos,", "Estimado señor García:"],
   ["¿Me pasas el informe?", "Le agradecería que me enviara el informe."],
   ["No puedo ir mañana.", "Lamento comunicarle que no podré asistir mañana."],
   ["¡Gracias, crack!", "Le agradezco de antemano su ayuda."],
   ["Un abrazo,", "Atentamente,"]
  ]},
  { "type": "h", "text": "نموذج: نفس الطلب بأسلوبين" },
  { "type": "p", "text": "ودي: «Oye Carlos, ¿me pasas el informe cuando puedas? Lo necesito para el viernes. ¡Gracias, crack!» — رسمي: «Estimado señor García: Me dirijo a usted para solicitar el informe trimestral. Le agradecería que me lo enviara antes del viernes, si fuera posible. Quedo a la espera de su respuesta. Atentamente, Omar Hassan.»", "ar": "ودي: (اسمع يا كارلوس، تبعتلي التقرير لما تفضى؟ محتاجه يوم الجمعة. متشكر يا بطل!) — رسمي: (الأستاذ الفاضل جارثيا: بخاطب حضرتك لطلب التقرير الربع سنوي. هكون ممنون لو تبعتهولي قبل يوم الجمعة لو أمكن. في انتظار ردكم. مع خالص التقدير، عمر حسن.)" },
  { "type": "speak", "en": "Le agradecería que me lo enviara antes del viernes, si fuera posible.", "ar": "هكون ممنون لو تبعتهولي قبل يوم الجمعة، لو أمكن." }
 ],
 "quiz": [
  { "q": "التحكم في الريجستر يعني:", "options": [{ "text": "كتابة أسرع" }, { "text": "تغيير الأسلوب حسب الموقف والمتلقي" }, { "text": "كلمات صعبة أكتر" }], "answer": 1, "explain": "نفس الفكرة بأسلوب يناسب الموقف — دي قمة مهارات الكتابة في المستوى ده." },
  { "q": "Lamento comunicarle que no podré asistir بديلها الودي:", "options": [{ "text": "No puedo ir" }, { "text": "Jamás iré" }, { "text": "No fui" }], "answer": 0, "explain": "نفس المعنى، ريجستر مختلف." },
  { "q": "si fuera posible — fuera هنا:", "options": [{ "text": "subjuntivo للتهذيب الزائد" }, { "text": "ماضي عادي" }, { "text": "غلط" }], "answer": 0, "explain": "si fuera posible = لو أمكن — صيغة رسمية ناعمة جداً." },
  { "q": "أنهي جملة مش مناسبة في إيميل رسمي؟", "options": [{ "text": "Quedo a su disposición" }, { "text": "¡Gracias, crack!" }, { "text": "Le agradezco de antemano" }], "answer": 1, "explain": "crack صياغة صحاب، ممنوعة في الرسمي." }
 ],
 "exercises": [
  { "task": "خد إيميل ودّي كتبته قبل كده وحوّله لرسمي: السلام، الطلب، والختام.", "hint": "Hola → Estimado... / ¿Me pasas...? → Le agradecería...", "code": "قبل: Hola Sara, ¿me mandas las fotos? — بعد: Estimada señora López: Le agradecería que me enviara las fotografías cuando fuera posible. Atentamente, Omar.", "why": "التحويل بين الأسلوبين هو أسرع تدريب على الوعي بالريجستر." },
  { "task": "اكتب نفس الرسالة (طلب إجازة يوم) مرتين: مرة لمديرك ومرة لصاحبك.", "hint": "نفس المعلومة، أسلوب مختلف تماماً.", "code": "رسمي: Estimado señor director: Le solicito un día libre por motivos personales... — ودي: Oye Karim, mañana no voy a trabajar, necesito un día libre. ¡Nos vemos!", "why": "كتابة نفس المحتوى مرتين بتكشف لك كل مفاتيح الأسلوب." }
 ]
},
{
 "id": "c2-speak",
 "level": "C2",
 "skill": "speaking",
 "nav": "كلام: التحكم في الأسلوب",
 "title": "🗣️ كلام: نفس الفكرة بـ ٣ أساليب",
 "subtitle": "تدرب على تغيير الأسلوب حسب الموقف: رسمي، محايد، ودّي",
 "blocks": [
  { "type": "p", "text": "الكلام في C2 هو التحكم اللحظي في الأسلوب: تتكلم رسمي مع مدير، دارج مع صاحب، أكاديمي في نقاش. اسمع الأمثلة، رددها، سجّل نسختك وقارن. التمرين ده للمذاكرة، مش امتحان." },
  { "type": "h", "text": "نفس الفكرة بـ ٣ أساليب" },
  { "type": "speak", "en": "رسمي: Lamento comunicarle que no podré asistir a la reunión.", "ar": "يؤسفني إبلاغكم إني مش هقدر أحضر الاجتماع." },
  { "type": "speak", "en": "محايد: Lo siento, pero no voy a poder ir a la reunión.", "ar": "متأسف، بس مش هقدر أروح الاجتماع." },
  { "type": "speak", "en": "ودّي: Oye, que no puedo ir a la reunión, ¿vale?", "ar": "اسمع، أنا مش هقدر أروح الاجتماع، ماشي؟" },
  { "type": "h", "text": "مفاتيح التحول" },
  { "type": "list", "items": [
   "الضمير: usted (رسمي) ← tú (ودّي) — والتصريف كله بيتبعها.",
   "الافتتاحية: Lamento comunicarle ← Lo siento ← Oye, que...",
   "الفعل: no podré asistir ← no voy a poder ir ← no puedo ir",
   "الختام: Quedo a su disposición ← Ya está ← ¿Vale?"
  ]},
  { "type": "dialogue", "lines": [
   { "who": "Sara", "en": "Omar, enséñame: ¿cómo dices «no puedo ir» al director?", "ar": "عمر، علمني: تقول إزاي (مش هقدر أروح) للمدير؟" },
   { "who": "Omar", "en": "Al director: «Lamento comunicarle que no podré asistir».", "ar": "للمدير: (يؤسفني إبلاغكم إني مش هقدر أحضر)." },
   { "who": "Sara", "en": "¿Y a mí?", "ar": "وليا أنا؟" },
   { "who": "Omar", "en": "A ti: «Oye Sara, que no puedo ir, ¿vale?»", "ar": "ليكي إنتي: (اسمعي يا سارة، أنا مش هقدر أروح، ماشي؟)" },
   { "who": "Sara", "en": "¡Qué diferencia! Es como dos idiomas.", "ar": "يا لفرق! كأنهم لغتين." },
   { "who": "Omar", "en": "Exacto. Dominar el idioma es dominar sus registros.", "ar": "بالظبط. التحكم في اللغة هو التحكم في أساليبها." }
  ]}
 ],
 "quiz": [
  { "q": "أهم مفتاح للتحول بين الأسلوبين:", "options": [{ "text": "سرعة الكلام" }, { "text": "الضمير (tú/usted) والافتتاحية والفعل" }, { "text": "كلمات أطول" }], "answer": 1, "explain": "الريجستر منظومة كاملة: ضمير، افتتاحية، فعل، ختام." },
  { "q": "Oye, que no puedo ir أسلوبها:", "options": [{ "text": "رسمي" }, { "text": "محايد" }, { "text": "ودّي جداً" }], "answer": 2, "explain": "Oye, que... ¿vale? = دارج صحاب خالص." },
  { "q": "Lamento comunicarle تناسب:", "options": [{ "text": "صاحبك" }, { "text": "مديرك أو مراسلة رسمية" }, { "text": "طفل" }], "answer": 1, "explain": "أعلى درجات الرسمية في الكلام." },
  { "q": "Dominar el idioma es dominar sus registros معناها:", "options": [{ "text": "التحكم في اللغة هو التحكم في أساليبها" }, { "text": "اللغة صعبة" }, { "text": "القواعد أهم حاجة" }], "answer": 0, "explain": "خلاصة الدرس كله في جملة." }
 ],
 "exercises": [
  { "task": "سجّل صوتك وإنت بتقول نفس الفكرة بـ ٣ أساليب: (أنا مش هقدر أحضر بكرة) — رسمي، محايد، ودّي.", "hint": "Lamento... / Lo siento... / Oye, que...", "code": "Lamento comunicarle que no podré asistir mañana. / Lo siento, pero no voy a poder ir mañana. / Oye, que mañana no puedo ir, ¿vale?", "why": "قول نفس الفكرة بـ ٣ أساليب ورا بعض هو أدق تدريب في المستوى ده." },
  { "task": "اسمع التسجيل واسأل نفسك: لو بعت ده لمديري، أنهي نسخة أختار؟ وليه؟", "hint": "الضمير والافتتاحية هما أول ما يتكشف.", "code": "النسخة الرسمية: usted + lamento + quedo a su disposición.", "why": "اختيار الأسلوب الصح للموقف هو المهارة نفسها، مش بس إنتاجها." }
 ]
}

);
