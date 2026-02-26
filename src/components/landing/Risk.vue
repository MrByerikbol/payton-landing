<template>
  <b-row class="p-0 p-0">
  <!-- begining of the question answer -->
  <b-col lg="12" class="p-0 m-0 ">
    <b-row class="p-0 m-0 ">
      <b-col lg="12" class="m-0 p-0 text-center">
        <div
          class="mx-auto my-5 p-4 p-md-5 rounded-4 text-white shadow-lg"
          style="background: rgba(0,0,0,0.86); max-width: 980px; text-align: justify; line-height: 1.55;"
        >
          <!-- Header -->
          <div class="d-flex align-items-center mb-4" style="gap: 1.2rem;">
            <div
              class="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
              style="width:68px;height:68px;background:linear-gradient(135deg,#dc3545,#fd7e14);
                     box-shadow:0 8px 24px rgba(0,0,0,.35), inset 0 0 0 2px rgba(255,255,255,.15);"
            >
              <!-- warning icon -->
              <svg width="40" height="40" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M7.938 2.016a1 1 0 0 1 1.124 0l6 4.5A1 1 0 0 1 14.999 8H1a1 1 0 0 1-.563-1.816l6-4.5z"/>
                <path d="M8 9a.905.905 0 0 0-.9.9v3.2a.9.9 0 1 0 1.8 0V9.9A.905.905 0 0 0 8 9zm0-1.5A1.1 1.1 0 1 0 8 5a1.1 1.1 0 0 0 0 2.2z"/>
              </svg>
            </div>
            <div class="flex-grow-1">
              <h2
                class="fw-bold mb-1"
                style="letter-spacing:.3px; font-size:clamp(1.8rem,2.1vw+1rem,2.5rem); line-height:1.15;"
              >
                Заявление о раскрытии информации о рисках
              </h2>
              <div class="text-white-50" style="font-size:.95rem;">
                Платформа Payton.kz / Частная компания «Digital Galaxy Ltd.»
              </div>
            </div>
          </div>

          <!-- Intro -->
          <p>
            Настоящее Заявление о раскрытии информации о рисках (далее – «Заявление») составлено
            в отношении использования платформы <strong>payton.kz</strong>, принадлежащей Частной компании
            <strong>«Digital Galaxy Ltd.»</strong> и предназначенной для проведения операций с цифровыми активами
            (включая веб-интерфейс и мобильные приложения) (далее совместно – «Платформа»).
          </p>
          <p>
            Заявление является неотъемлемой частью Пользовательского соглашения и должно
            рассматриваться совместно с Политикой конфиденциальности и Политикой AML/CFT Платформы.
          </p>
          <p>
            Пользуясь Платформой, вы подтверждаете, что ознакомлены и понимаете природу и объём рисков,
            связанных с операциями с цифровыми активами и использованием услуг Платформы. Вы осознаёте,
            что несёте полную ответственность за оценку целесообразности, пригодности и приемлемости
            таких операций в соответствии с вашими личными обстоятельствами и финансовыми возможностями.
          </p>
          <p>
            Частная компания <strong>«Digital Galaxy Ltd.»</strong> не предоставляет инвестиционных советов
            и не даёт гарантии доходности. Вы используете Платформу на свой страх и риск. Приведённая ниже
            информация не исчерпывает все возможные риски – при необходимости обратитесь
            за независимой консультацией.
          </p>

          <!-- 1. Общие риски -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem; line-height:1.1;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#ffc107" aria-hidden="true">
                <path
                  d="M8.982 1.566a1.13 1.13 0 0 0-1.964 0L.165 13.233C-.12 13.72.256 14.333.804 14.333h14.392c.548 0 .924-.613.639-1.1L8.982 1.566zM8 5.5a.905.905 0 0 1 .9.9v3.2a.9.9 0 1 1-1.8 0V6.4A.905.905 0 0 1 8 5.5zm0 7.1a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z"
                />
              </svg>
              <h5
                class="text-white-50 text-uppercase fw-semibold mb-0"
                style="letter-spacing:.5px;"
              >
                1. Общие риски, связанные с цифровыми активами
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>1.1. Отсутствие статуса законного платёжного средства.</strong>
                Цифровые активы, как правило, не являются официальным (государственным) платёжным
                средством и не обеспечены государственными гарантиями.
              </li>
              <li class="mt-2">
                <strong>1.2. Высокая волатильность.</strong>
                Котировки цифровых активов могут быстро и существенно меняться в обе стороны:
                цена может резко упасть вплоть до нулевой стоимости, включая и стейблкоины при потере привязки.
              </li>
              <li class="mt-2">
                <strong>1.3. Риск полной или частичной потери вложений.</strong>
                Инвестиции в цифровые активы могут привести к полной или частичной утрате вложенных средств.
              </li>
              <li class="mt-2">
                <strong>1.4. Ограниченная ликвидность.</strong>
                Некоторые активы могут быть слабо ликвидными или вовсе неликвидными. В отдельных
                рыночных условиях закрыть позицию или продать актив может быть сложно или невозможно.
              </li>
              <li class="mt-2">
                <strong>1.5. Сложность и недостаток информации.</strong>
                Оценка и понимание рисков цифровых активов требуют специальных знаний.
                Отсутствие таких знаний повышает риск ошибок.
              </li>
              <li class="mt-2">
                <strong>1.6. Киберриски.</strong>
                Цифровые активы и связанные с ними сервисы уязвимы к кибератакам:
                взлому, фишингу, потере ключей и иным техническим уязвимостям.
              </li>
              <li class="mt-2">
                <strong>1.7. Ограниченность механизма восстановления.</strong>
                Процедуры восстановления утраченных или похищенных активов ограничены
                и в ряде случаев отсутствуют.
              </li>
              <li class="mt-2">
                <strong>1.8. Необратимость транзакций.</strong>
                Транзакции в большинстве блокчейнов необратимы: ошибочные или мошеннические
                переводы, как правило, не подлежат возврату.
              </li>
              <li class="mt-2">
                <strong>1.9. Рыночные и поведенческие риски.</strong>
                Ценообразование цифровых активов зависит от готовности участников рынка
                обменивать активы. Спрос может исчезнуть, что приведёт к резкому падению стоимости.
              </li>
              <li class="mt-2">
                <strong>1.10. Технологические и эксплуатационные риски.</strong>
                Сбои оборудования, программного обеспечения, сбои в интернет-соединении или
                у контрагентов могут привести к невозможности исполнить ордеры, задержкам
                или неправильному отражению сделок.
              </li>
              <li class="mt-2">
                <strong>1.11. Технологические обновления и изменения протоколов.</strong>
                Изменения протоколов (hard fork, airdrop и др.) могут повлиять на доступность,
                функциональность или стоимость цифровых активов, а также привести к временной
                приостановке операций на Платформе.
              </li>
              <li class="mt-2">
                <strong>1.12. Риск делистинга.</strong>
                Отдельные цифровые активы могут быть исключены (делистинг) из обращения
                на Платформе без предварительного уведомления в связи с техническими,
                рыночными или регуляторными причинами.
              </li>
            </ul>
          </div>

          <!-- 2. Регуляторные и правовые риски -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M8 1a2 2 0 0 1 2 2h3.5a.5.5 0 0 1 .5.5V5H2V3.5a.5.5 0 0 1 .5-.5H6a2 2 0 0 1 2-2z"
                />
                <path
                  d="M2 6h12v6.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V6zm5.5 1v4h1V7h-1z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                2. Регуляторные и правовые риски
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>2.1. Изменение регулирования.</strong>
                Законодательство и регуляторные требования в отношении цифровых активов
                быстро развиваются. Новые положения или их трактовка регуляторами
                (включая AFSA и иные компетентные органы) могут ограничить или
                запретить отдельные операции, повлиять на стоимость активов
                или привести к приостановлению деятельности Платформы.
              </li>
              <li class="mt-2">
                <strong>2.2. Юрисдикционные различия.</strong>
                Операции с цифровыми активами в разных юрисдикциях могут регулироваться
                по-разному: то, что разрешено в одной юрисдикции, может быть ограничено в другой.
              </li>
              <li class="mt-2">
                <strong>2.3. Налоговые обязательства.</strong>
                Доходы и сделки с цифровыми активами могут облагаться налогами и сборами,
                правила которых могут быть неоднозначны и изменяться со временем.
                Пользователь несёт ответственность за соблюдение налогового законодательства.
              </li>
            </ul>
          </div>

          <!-- 3. Операционные и контрагентские риски -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M3 2a1 1 0 0 0-1 1v3h12V3a1 1 0 0 0-1-1H3zm-1 6v5a1 1 0 0 0 1 1h4V8H2zm6 0v6h4a1 1 0 0 0 1-1V8H8z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                3. Операционные и контрагентские риски
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>3.1. Риск поставщиков услуг и контрагентов.</strong>
                Частная компания «Digital Galaxy Ltd.» использует сторонних провайдеров ликвидности,
                кастодиальных провайдеров (Digital Wallet Service Providers), платёжных агрегаторов и др.
                Их отказ, банкротство, технические проблемы или нарушение обязательств могут привести
                к задержкам, утрате средств или невозможности исполнения операций.
              </li>
              <li class="mt-2">
                <strong>3.2. Риски интеграции и API.</strong>
                Ошибки в интеграции с биржами, API-сервисы поставщиков или собственные технические
                сбои Платформы могут привести к некорректному исполнению ордеров
                или неверному отображению балансов.
              </li>
              <li class="mt-2">
                <strong>3.3. Ограничения доступа.</strong>
                Доступ к Платформе или отдельным её функциям может быть приостановлен
                в связи с техническим обслуживанием, форс-мажором, требованиями регулятора
                или по причинам информационной безопасности.
              </li>
              <li class="mt-2">
                <strong>3.4. Риск внешних транзакций и переводов.</strong>
                Переводы на внешние кошельки или адреса, не контролируемые Платформой,
                осуществляются на ваш страх и риск. Частная компания «Digital Galaxy Ltd.»
                не несёт ответственности за ошибки или потери при таких транзакциях.
              </li>
            </ul>
          </div>

          <!-- 4. Риски, связанные с данными -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M8 1a4 4 0 0 0-4 4v2H3a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-1V5a4 4 0 0 0-4-4zM6 5a2 2 0 1 1 4 0v2H6V5z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                4. Риски, связанные с безопасностью данных и конфиденциальностью
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>4.1. Обработка персональных данных.</strong>
                При использовании Платформы Частная компания «Digital Galaxy Ltd.»
                собирает и обрабатывает персональные данные в соответствии с Политикой конфиденциальности.
                Утечка или несанкционированный доступ к персональным данным может привести
                к убыткам и репутационным потерям.
              </li>
              <li class="mt-2">
                <strong>4.2. Хранение и использование клиентских данных третьими лицами.</strong>
                Частная компания «Digital Galaxy Ltd.» сотрудничает с поставщиками KYC/KYT
                и иными контрагентами, часть данных может передаваться третьим лицам
                в рамках оказания услуг. При этом такие передачи осуществляются
                в соответствии с действующими требованиями по защите данных.
              </li>
            </ul>
          </div>

          <!-- 5. Финансовые риски -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M2 2h12v3H2V2zm0 5h12v3H2V7zm0 5h12v2H2v-2z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                5. Финансовые риски
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>5.1. Риск запасов (inventory risk).</strong>
                Если Частная компания «Digital Galaxy Ltd.» держит резервы цифровых активов
                или фиатных средств, изменение обменного курса между моментом закупки
                и моментом продажи может привести к убыткам для компании или к необходимости
                корректировать цену для клиентов.
              </li>
              <li class="mt-2">
                <strong>5.2. Нет гарантированной прибыли.</strong>
                Частная компания «Digital Galaxy Ltd.» не гарантирует доходность транзакций
                или инвестиций. Прошлые показатели не являются индикатором будущих результатов.
              </li>
            </ul>
          </div>

          <!-- 6. Риски преступного характера и комплаенс -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M5.338 1.59a61 61 0 0 0-2.837.856A1 1 0 0 0 1 3.39V6c0 5.255 3.522 7.507 6.364 8.651a1 1 0 0 0 .272.06 1 1 0 0 0 .272-.06C10.75 13.507 14 11.255 14 6V3.39a1 1 0 0 0-.5-.864 61 61 0 0 0-2.838-.856c-.39-.12-.778-.24-1.158-.368a4 4 0 0 0-2.008 0c-.38.128-.768.248-1.158.368"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                6. Риски преступного характера и комплаенс
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>6.1. Риск отмывания денег и санкций.</strong>
                Характер цифровых активов повышает риск злоупотребления для отмывания средств,
                финансирования терроризма и иных противоправных действий. Частная компания
                «Digital Galaxy Ltd.» применяет KYC/KYT, мониторинг и иные меры
                для обнаружения и предотвращения таких операций, но такие меры не дают 100% гарантии.
              </li>
              <li class="mt-2">
                <strong>6.2. Блокировка и заморозка средств.</strong>
                В случае подозрения на противоправную деятельность или по требованию
                регулятора/правоохранительных органов средства на счётах могут быть
                заморожены или ограничены.
              </li>
              <li class="mt-2">
                <strong>6.3. Ограничения доступа для санкционных лиц и юрисдикций.</strong>
                Услуги Платформы недоступны для лиц, являющихся резидентами или гражданами стран,
                находящихся под международными санкциями, а также лиц, включённых
                в санкционные списки (OFAC, EU, UN, UK и др.).
              </li>
            </ul>
          </div>

          <!-- 7. Дополнительные риски пользователя -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M8 0a5 5 0 0 0-5 5v.278A2 2 0 0 0 2 7v5a2 2 0 0 0 2 2h2.5l.5 2 1-2H11a2 2 0 0 0 2-2V7a2 2 0 0 0-1-1.722V5a5 5 0 0 0-5-5z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                7. Дополнительные риски пользователя
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>7.1. Самостоятельные ошибки.</strong>
                При указании неверного адреса кошелька, при выборе неправильной сети
                (например, ERC-20 vs BEP-20) или других некорректных параметров транзакции,
                средства могут быть необратимо утеряны.
              </li>
              <li class="mt-2">
                <strong>7.2. Недостаток страхования.</strong>
                Отсутствие признанной и универсальной схемы компенсации для пользователей
                в случае потери средств. Отсутствие страхового покрытия означает, что убытки,
                понесённые пользователями, могут не возмещаться.
              </li>
              <li class="mt-2">
                <strong>7.3. Ограничения на использование в будущем.</strong>
                Нет гарантий, что контрагенты, торговая площадка или третьи лица,
                принявшие цифровой актив в оплату в настоящем, будут принимать его в будущем.
              </li>
            </ul>
          </div>

          <!-- 8. Force majeure -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M4.5 3a1 1 0 0 1 .832-.555L9.6 2.01a1 1 0 0 1 1.027.64l1.8 4.8a1 1 0 0 1-.26 1.08l-6.4 5.8A1 1 0 0 1 4 13.8V3.5a1 1 0 0 1 .5-.866z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                8. Force majeure и технологические приостановки
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>8.1. Форс-мажор.</strong>
                Частная компания «Digital Galaxy Ltd.» не несет ответственность
                за непредвиденные события, находящиеся вне нашего контроля
                (военные действия, стихийные бедствия, массовые кибератаки, эмбарго,
                действия регуляторов и пр.), которые могут привести к приостановке
                работы Платформы или невозможности исполнения операций.
              </li>
              <li class="mt-2">
                <strong>8.2. Техническое обслуживание.</strong>
                Частная компания «Digital Galaxy Ltd.» вправе ограничивать доступ к Платформе
                для проведения технического обслуживания. Компания стремится минимизировать
                неудобства и заранее информировать пользователей, когда это возможно.
              </li>
            </ul>
          </div>

          <!-- 9. Налоговые обязательства -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M1 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 .8.4l1.1 1.467A1 1 0 0 0 8.2 5.8L9 5h6v8a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                9. Налоговые обязательства
              </h5>
            </div>
            <p class="mb-0">
              Пользователи обязаны самостоятельно исполнять налоговые обязательства,
              возникшие в связи с операциями с цифровыми активами.
              Частная компания «Digital Galaxy Ltd.» не предоставляет налоговых консультаций.
            </p>
          </div>

          <!-- 10. Ответственность и ограничения -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM7 4.5h2V9H7V4.5zm1 6.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                10. Ответственность и ограничения
              </h5>
            </div>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li>
                <strong>10.1. Ограничение ответственности.</strong>
                Частная компания «Digital Galaxy Ltd.» не даёт гарантий отсутствия убытков
                и не несёт ответственности за косвенные, упущенные выгоды и прочие предусмотренные
                законодательством исключения, за исключением случаев, прямо предусмотренных
                пользовательским соглашением или действующим законодательством.
              </li>
              <li class="mt-2">
                <strong>10.2. Рекомендация.</strong>
                Перед началом операций с цифровыми активами оцените свои финансовые возможности,
                инвестиционные цели и степень допускаемого риска. При необходимости получите
                профессиональную консультацию.
              </li>
            </ul>
          </div>

          <!-- 11. Контакты -->
          <div class="mt-4">
            <div class="d-flex align-items-center mb-2" style="gap:.6rem;">
              <!-- icon -->
              <svg width="20" height="20" viewBox="0 0 16 16" fill="#0dcaf0" aria-hidden="true">
                <path
                  d="M3.654 1.328a.678.678 0 0 1 .738-.057l2.522 1.26a.678.678 0 0 1 .346.77l-.7 2.803a.678.678 0 0 1-.588.51c-.26.026-.51.08-.747.16a8.385 8.385 0 0 0 3.1 3.1c.08-.238.134-.487.16-.747a.678.678 0 0 1 .51-.588l2.803-.7a.678.678 0 0 1 .77.346l1.26 2.522a.678.678 0 0 1-.057.738l-1.247 1.55c-.215.268-.54.43-.884.43C6.728 15.5 1.5 10.272 1.5 3.781c0-.344.162-.669.43-.884l1.724-1.569z"
                />
              </svg>
              <h5 class="text-white-50 text-uppercase fw-semibold mb-0" style="letter-spacing:.5px;">
                11. Контакты и дополнительные сведения
              </h5>
            </div>
            <p>
              По всем вопросам, связанным с рисками, безопасностью и соблюдением требований
              регулятора, вы можете обращаться в нашу службу поддержки и в отдел комплаенса:
            </p>
            <ul class="mb-0 ps-3" style="line-height:1.55;">
              <li><strong>Эл. почта:</strong> support@payton.kz</li>
              <li><strong>Тел.:</strong> +7 (717) 2 XX-XX-XX</li>
              <li>
                <strong>Адрес:</strong> Республика Казахстан, г. Астана, ул. Туркестан,
                дом 8/2, н.п. 11, офис 1104
              </li>
            </ul>
          </div>

          <!-- Conclusion -->
          <div class="mt-4 pt-3 border-top" style="border-color: rgba(255,255,255,.15) !important;">
            <p class="mb-0 text-white-50">
              Пользовательское участие в операциях с цифровыми активами связано
              с существенными рисками. Частная компания <strong>«Digital Galaxy Ltd.»</strong>
              стремится обеспечивать прозрачность, безопасность и соответствие законодательству,
              однако не может исключить всех возможных рисков, присущих цифровым активам
              и сопутствующим технологиям.
            </p>
          </div>
        </div>
      </b-col>
    </b-row>
  </b-col>
</b-row>

</template>

<script>
    
    import axios from 'axios';
    import {mapActions,mapState} from 'vuex';
    export default {
        name: "About",
        data(){
            return {
                svgWidth: 150,
                svgHeight: 30,
                coinData: [],
                items: [
                    { title: "Как это работает?", content: "Здесь будет текстовое описание", active: false },
                    { title: "Как я могу торговать криптовалютой?", content: "Здесь будет текстовое описание", active: false },
                ]
            }
        },
        methods:{
            changeRoute(routeName){
                this.$router.push('/'+routeName)
            },
            async fetchBitcoinPriceData(ids) {
                const endpoint = 'https://api.coingecko.com/api/v3/coins/markets?x_cg_demo_api_key=CG-UhwnpGqWNHeMipRrQ8Wr5Yxr';
                const params = {
                    vs_currency: 'usd',
                    days: 0, // Fetch 7 days of data
                    interval: 'daily',
                    ids:ids,
                    order: 'market_cap_desc', // Order by market capitalization
                    per_page: 2, // Number of coins per page
                    page: 1, // Page number
                    sparkline: true // Disable sparkline
                };

                try {
                    const response = await axios.get(endpoint, {
                        params: params,
                        headers: {
                            'Content-Type': 'application/json',
                            'X-CoinGecko-Api-Key': 'CG-UhwnpGqWNHeMipRrQ8Wr5Yxr'
                        }
                    });
                    
                    console.log('Bitcoin price data:', response.data);
                    
                
                    // Truncate sparkline_in_7d to include only the last 7 days
                    const coinData = response.data.map(coin => {
                        const sparklineData = coin.sparkline_in_7d.price.slice(-7); // Get the last 7 days
                        return { ...coin, sparkline_in_7d: sparklineData };
                    });

                    
                    this.coinData = this.coinData.concat(coinData);
                    
                } catch (error) {
                    console.error('Error fetching Bitcoin price data:', error);
                }
            },
            generatePath(priceData, index) {
                const dataLength = priceData.length;
                const priceMax = Math.max(...priceData);
                const priceMin = Math.min(...priceData);
                const priceRange = priceMax - priceMin;
                const xStep = this.svgWidth / (dataLength - 1);

                let path = `M0 ${this.svgHeight - ((priceData[0] - priceMin) / priceRange) * this.svgHeight}`;
                for (let i = 1; i < dataLength; i++) {
                    const x = i * xStep;
                    const y = this.svgHeight - ((priceData[i] - priceMin) / priceRange) * this.svgHeight;
                    path += ` L${x} ${y}`;
                }

                return path;
            },
            toggleAccordion(index) {
                this.items[index].active = !this.items[index].active;
            },
            hasRole(roleName){
                if(this.loginedUser && this.loginedUser.userRoles){
                    let roleNames = this.loginedUser.userRoles;
                    if(roleNames.length>0){
                    //alert(JSON.stringify(roleNames));
                    for(let r=0;r<roleNames.length;r++){
                        
                        if(roleNames[r].name===roleName){
                        return true;
                        }
                    }
                    }
                    else{
                    return false;
                    }
                }
                return false;
                
                
            }
        },
        mounted(){
            this.fetchBitcoinPriceData( 'bitcoin,ethereum');
      
            this.fetchBitcoinPriceData( 'tether,binancecoin');
        },
        computed:{
            ...mapState([
                'loginedUser'
            ]),
        }
        
    }   
</script>
<style>
    .copyright{        
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px;
    }
    .main-bottom-top{
        height: 1px;
        background: var(--Neutrals-2, #23262F);
    }
    .no-style-input{
        appearance: none;
        background-color: transparent;
        border: none;
        outline: none;
        font-family: inherit;
        font-size: inherit;
        color: inherit;
        line-height: inherit;
        padding: 0;
        margin: 0;
    }
    .sub-container{
        border-radius: 16px;
        border: 2px solid var(--Neutrals-6, #E6E8EC);
    }
    .footer-addr{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px;
    }
    .footer-link{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px;
    }
    .accordion-item{
        cursor: pointer;
    }
    .accordion-item-answer{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px;
    }
    .accordion-item-question{
        cursor: pointer;
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px; /* 150% */
    }
    .accordion-item {
        width: 100%;
        max-width: 546px;
        margin: 0 auto;
        border-bottom:1px solid var(--Neutrals-3, #353945);
        
    }
    .service-btn-container{
        cursor: pointer;
        border-radius: 12px;
        background: var(--Primary-1, #EFB914);
    }
    .service-btn-text{
        color: var(--Neutrals-8, #FCFCFD);
        text-align: center;
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px;
    }
    .service-item-desc{
        color: var(--Neutrals-4, #777E90);
        text-align: center;
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px;
    }
    .service-item-name{
        color: var(--Neutrals-8, #FCFCFD);
        text-align: center;
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px;
    }
    .service-item{
        border-radius: 20px;
        background: var(--Neutrals-1, #141416);
    }
    .service-desc{
        color: var(--Neutrals-4, #777E90);
        text-align: center;
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px;
    }
    .no-style {
        color: inherit; /* Inherit color from parent */
        text-decoration: none; /* Remove underline */
    }
    .news-item-desc{
        
        color: var(--Neutrals-4, #777E90);
        overflow: visible; 
        white-space: normal; 
        text-overflow: clip;
        /* Caption */
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px; /* 171.429% */
    }
    .news-item-title{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px; /* 150% */
    }
    .main-news-desc{
        overflow: hidden;
        color: var(--Neutrals-4, #777E90);
        text-overflow: ellipsis;
        white-space: pre-wrap;
        height: auto;
        /* Body 2 */
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px; /* 150% */
    }
    .main-news-title{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 32px;
        font-style: normal;
        font-weight: 700;
        line-height: 40px; /* 125% */
        letter-spacing: -0.96px;
    }
    .trade-btn-text{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px;
    }
    .trade-btn{
        cursor: pointer;
        border-radius: 8px;
        border: 2px solid var(--Neutrals-3, #353945);
    }
    .list-text-percentage{
        color: var(--Primary-4, #58BD7D);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px;
    }
    .list-text-price{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px; 
    }
    .list-sep{
        height: 1px;
        border-radius: 2px;
        background: var(--Neutrals-3, #353945);
    }
    .list-text-code{
        color: var(--Neutrals-5, #B1B5C3);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px;
    }
    .list-text-crypto{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px;
    }
    .list-text-number{
        color: var(--Neutrals-4, #777E90);
        text-align: center;
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 500;
        line-height: 24px;
    }
    .list-header-text{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px;
    }
    .tab-btn:hover{
        cursor: pointer;
        border-radius: 8px;
        background: var(--Neutrals-3, #353945);
    }
    .tab-btn:hover .tab-btn-text{
        color: var(--Neutrals-8, #FCFCFD);
    }
    .tab-btn-text{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 14px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px;
    }
    .more-btn-text{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px;
    }
    .more-btn-container{
        cursor: pointer;
        border-radius: 12px;
        border: 2px solid var(--Neutrals-3, #353945);
    }
    .clist-title{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 48px;
        font-style: normal;
        font-weight: 700;
        line-height: 56px;
        letter-spacing: -0.96px;
    }
    .main-sep{
        height: 1px;
        background: #B1B5C3;
    }
    .crypto-cost-current{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 24px;
        font-style: normal;
        font-weight: 700;
        line-height: 32px;
    }
    .crypto-cost-prev{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px;
    }
    .crypto-percentage{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 600;
        line-height: 20px;
        border-radius: 24px;
        background: var(--Primary-3, #FF6838);
    }
    .crypto-name{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 12px;
        font-style: normal;
        font-weight: 600;
        line-height: 20px;
    }
    .crypto-item:hover{
        cursor: pointer;
        border-radius: 16px;
        background: var(--Neutrals-3, #353945);
        box-shadow: 0px 64px 64px -48px rgba(15, 15, 15, 0.10);
    }
    .banner-crypto-container{
        border-radius: 24px;
        background: var(--Neutrals-2, #23262F);
    }
    .banner-title{
        color: var(--Neutrals-8, #FCFCFD);
        font-family: Inter;
        font-size: 64px;
        font-style: normal;
        font-weight: 700;
        line-height: 64px;
        letter-spacing: -1.28px;
    }
    .banner-desc{
        color: var(--Neutrals-4, #777E90);
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 24px;
    }
    .crypto-btn{
        border-radius: 12px;
        border: 2px solid var(--Neutrals-4, #777E90);
    }
    .crypto-btn-text{
        color: var(--Neutrals-8, #FCFCFD);
        text-align: right;
        font-family: Inter;
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: 16px;
    }
</style>

