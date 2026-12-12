/**
 * Everything the settings module says, in Brazilian Portuguese.
 *
 * Authored from `../en/settings.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Register.** «Você» with the verb in the third person, as everywhere else in
 * the Brazilian catalogue.
 *
 * **Plural.** `Intl.PluralRules('pt-BR')` reports `one`, `many` and `other`;
 * `many` is CLDR's branch for the millions and inflects like `other`.
 *
 * **Length is load-bearing here.** Two controls on these screens truncate: the
 * hint under each section link, and the trigger of every regional select. Each
 * `nav.*.hint` therefore stays inside the English one's width, and
 * `regional.workspaceDefault` leads with a bare «Padrão» rather than
 * a full translation of «workspace default».
 *
 * **Dates.** Nothing here restates a date format: the Brazilian month and
 * weekday names and the `d de MMM de y` pattern are frozen in
 * `src/lib/format-tables.ts`, and `language.sample.date` renders from it.
 *
 * **Currency names are lower case**, as Portuguese writes them.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Histórico de versões',
  'nav.releases.hint': 'Confira as melhorias',
  'releases.title': 'Histórico de versões',
  'releases.description': 'Melhorias e correções lançadas no planned.travel.',
  'releases.version': 'Versão {version}',
  'releases.shipped': 'Lançada em {date}',
  'releases.updated': 'Notas atualizadas em {date}',
  'releases.features': 'Melhorias',
  'releases.fixes': 'Correções',
  'releases.empty.title': 'Ainda não há notas de versão',
  'releases.empty.body': 'As melhorias e correções publicadas aparecerão aqui.',
  'releases.error':
    'Não foi possível carregar o histórico de versões. Tente novamente.',
  'releases.olderError':
    'Não foi possível carregar as versões anteriores. Sua lista atual continua disponível.',
  'releases.retry': 'Tentar novamente',
  'releases.loading': 'Carregando o histórico de versões…',
  'releases.older': 'Mostrar versões anteriores',
  'releases.fallback': 'Estas notas estão disponíveis em inglês.',
  'releases.loaded': {
    one: 'Versões anteriores carregadas: {value}.',
    many: 'Versões anteriores carregadas: {value}.',
    other: 'Versões anteriores carregadas: {value}.',
  },

  'workspace.invite.invite': 'Convidar',
  'workspace.invite.resend': 'Reenviar',
  'workspace.invite.revoke': 'Revogar',
  'workspace.invite.confirm': 'Revogar convite',
  'workspace.invite.expired': 'Expirado',
  'workspace.invite.by': 'Convite de {name}',
  'workspace.invite.sent': 'Convite enviado',
  'workspace.invite.revoked': 'Convite revogado',
  'workspace.invite.delivery':
    'Convite salvo, mas o envio falhou. Use Reenviar para tentar novamente.',
  'workspace.invite.duplicate': 'Já existe um convite pendente. Use Reenviar.',
  'workspace.invite.existing':
    'Esta pessoa já faz parte do espaço de trabalho.',
  'workspace.invite.failed':
    'Convite indisponível. Atualize a lista e tente novamente.',
  'workspace.invite.reload': 'Atualizar convites',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Conta',
  'page.title': 'Configurações',
  'page.description':
    'Tudo sobre você, sobre o seu espaço de trabalho e sobre como o planned.travel se comporta',
  'page.error': 'As configurações não carregaram',

  'nav.label': 'Seções das configurações',
  'nav.profile': 'Perfil',
  'nav.profile.hint': 'Você, as datas e o dinheiro',
  'nav.language': 'Idioma',
  'nav.language.hint': 'O idioma de cada tela',
  'nav.appearance': 'Aparência',
  'nav.appearance.hint': 'Tema, movimento e o mapa',
  'nav.security': 'Segurança',
  'nav.security.hint': 'Senha, duas etapas, chaves',
  'nav.notifications': 'Notificações',
  'nav.notifications.hint': 'Caixa, e-mail e celular',
  'nav.workspace': 'Espaço de trabalho',
  'nav.workspace.hint': 'Membros e padrões comuns',
  'nav.admin': 'Console do espaço de trabalho',
  'nav.admin.hint': 'Membros, convites e atividade recente',
  'nav.billing': 'Pagamento',
  'nav.billing.hint': 'Plano, vagas e faturas',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Salvar as mudanças',
  'error.retryBody': 'Nada foi perdido. Confira sua conexão e tente de novo.',
  'role.owner': 'Proprietário',
  'role.admin': 'Administrador',
  'role.member': 'Membro',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Padrão — {value}',
  'regional.currency.AUD': 'dólar australiano',
  'regional.currency.CAD': 'dólar canadense',
  'regional.currency.CHF': 'franco suíço',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'libra esterlina',
  'regional.currency.JPY': 'iene japonês',
  'regional.currency.PLN': 'zloty polonês',
  'regional.currency.SEK': 'coroa sueca',
  'regional.currency.USD': 'dólar americano',
  'regional.distance.metric': 'Quilômetros',
  'regional.distance.imperial': 'Milhas',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Seu perfil não carregou',
  'profile.account.title': 'Sua conta',
  'profile.account.description':
    'Seu nome e seu e-mail vêm da conta com que você entra.',
  'profile.email.verified': 'E-mail verificado',
  'profile.email.unverified': 'E-mail não verificado',
  'profile.twoFactor.on': 'Duas etapas ligadas',
  'profile.figure.workspace': 'Espaço de trabalho',
  'profile.figure.role': 'Papel',
  'profile.figure.joined': 'Membro desde',
  'profile.figure.joinedUnknown': 'Sem registro',
  'profile.regional.title': 'Datas, dinheiro e unidades',
  'profile.regional.description':
    'Isto vale só para você e passa na frente do padrão do espaço de trabalho. Deixe um como está e ele segue o espaço.',
  'profile.regional.saving': 'Salvando suas preferências',
  'profile.regional.saved': 'Suas preferências estão salvas',
  'profile.regional.saveFailed': 'Suas preferências não foram salvas',
  'profile.language.label': 'Idioma',
  'profile.language.hint':
    'Escolhido em uma tela só dele, onde cada idioma aparece na própria escrita.',
  'profile.language.action': 'Mudar',
  'profile.timezone.label': 'Fuso horário',
  'profile.timezone.hint':
    'Os horários de partida e de chegada aparecem neste fuso.',
  'profile.currency.label': 'Moeda',
  'profile.currency.hint':
    'Viagens novas começam nesta moeda; cada viagem pode trocar.',
  'profile.dateFormat.label': 'Formato de data',
  'profile.weekStart.label': 'A semana começa em',
  'profile.weekStart.hint':
    'Vale para todos os calendários, inclusive a grade anual das férias.',
  'profile.distance.label': 'Distância',

  /* --------------------------------------------------------------- language */
  'language.error': 'Suas configurações de idioma não carregaram',
  'language.section.title': 'Idioma',
  'language.section.description':
    'Cada tela, cada botão e cada data aparecem no idioma que você escolher aqui — vinte e três, cada um escrito na própria escrita.',
  'language.label': 'Escolha um idioma',
  'language.followWorkspace': 'Seguir o espaço de trabalho',
  'language.state.yours': 'Seu idioma',
  'language.state.workspace': 'Vem do espaço de trabalho',
  'language.state.hint.override':
    'É uma escolha sua. Vale só para você, em todos os dispositivos de onde você entrar.',
  'language.state.hint.workspace':
    'Você não tem um idioma próprio, então lê o que o espaço de trabalho estiver usando. Um proprietário ou administrador pode mudar isso em Espaço de trabalho.',
  'language.saved': 'o planned.travel agora fala {language}',
  'language.saveFailed': 'Seu idioma não mudou',
  'language.saveFailedBody':
    'Nada foi perdido e você continua lendo {language}. Confira sua conexão e escolha de novo.',
  'language.reload.title': 'Seu idioma está salvo',
  'language.reload.body':
    'Esta página não conseguiu terminar de mudar para {language}. Recarregue para ler o produto no idioma novo.',
  'language.sample.title': 'Como datas e números vão aparecer',
  'language.sample.description':
    'Os mesmos três valores, escritos como este idioma escreve.',
  'language.sample.date': 'Uma data',
  'language.sample.number': 'Um número',
  'language.sample.money': 'Um valor',
  'language.legal':
    'Os termos e o aviso de privacidade são publicados só em inglês. Todo o resto do produto está traduzido.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Disposição',
  'appearance.layout.label': 'Layout amplo',
  'appearance.layout.hint':
    'Use toda a largura do aplicativo e alinhe os widgets do painel com a próxima viagem. Salvo apenas neste navegador.',
  'appearance.error': 'A aparência não carregou',
  'appearance.theme.title': 'Tema',
  'appearance.theme.description':
    'Os dois temas foram desenhados, não invertidos. Fique com o que você lê mais à vontade.',
  'appearance.theme.light': 'Claro',
  'appearance.theme.lightHint': 'Papel quente, o dia inteiro',
  'appearance.theme.dark': 'Escuro',
  'appearance.theme.darkHint': 'Carvão quente, nunca preto',
  'appearance.theme.system': 'Sistema',
  'appearance.theme.systemHint': 'Seguir o aparelho',
  'appearance.theme.showing': 'Agora aparece a paleta {palette}.',
  'appearance.theme.showingSystem':
    'Agora aparece a paleta {palette}, seguindo o seu aparelho.',
  'appearance.palette.light': 'clara',
  'appearance.palette.dark': 'escura',
  'appearance.motion.title': 'Movimento e mapas',
  'appearance.motion.label': 'Reduzir o movimento',
  'appearance.motion.hint':
    'Transforma as animações de entrada em um fade simples. A opção de reduzir movimento do seu sistema também é sempre respeitada.',
  'appearance.map.label': 'Estilo do mapa',
  'appearance.map.hint': 'O mapa base usado no planejador e no mapa-múndi.',
  'appearance.map.workspace': 'Seguir o espaço de trabalho',
  'appearance.map.workspaceHint':
    'O que o proprietário do espaço de trabalho escolheu.',
  'appearance.map.auto': 'Automático',
  'appearance.map.autoHint': 'Segue o seu tema claro ou escuro.',
  'appearance.map.paper': 'Papel',
  'appearance.map.paperHint': 'Quente e claro, seja qual for o seu tema.',
  'appearance.map.charcoal': 'Carvão',
  'appearance.map.charcoalHint': 'Quente e escuro, seja qual for o seu tema.',
  'appearance.map.quiet': 'Discreto',
  'appearance.map.quietHint':
    'Sem nomes de ruas, para os seus alfinetes aparecerem primeiro.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Em uma tela compartilhada',
  'appearance.privacy.codesLabel':
    'Ocultar os códigos de confirmação até eu pedir',
  'appearance.privacy.codesHint':
    'As referências de reserva e os números de confirmação ficam mascarados na mesa de reservas e nos transportes até você clicar ou tocar neles, e voltam a ficar mascarados quando você passa para outra coisa. Os preços nunca são ocultados.',
  'appearance.saveFailed': 'Essa mudança não foi guardada',
  'appearance.saveFailedBody':
    'Aqui ela aparece, mas o próximo dispositivo de onde você entrar não vai ter.',

  /* --------------------------------------------------------------- security */
  'security.error': 'A segurança não carregou',
  'security.unverified.title':
    'Seu endereço de e-mail ainda não foi verificado',
  'security.unverified.body':
    'Redefinições de senha e convites de viagem vão para {email}. Verificar é o que prova que o endereço é seu.',
  'security.unverified.action': 'Mandar o link de novo',
  'security.signin.title': 'Acesso',
  'security.signin.description':
    'Como você prova que é você. As duas etapas e as chaves de acesso são mais fortes que uma senha sozinha.',
  'security.email.label': 'Endereço de e-mail',
  'security.email.verified': 'Verificado',
  'security.email.unverified': 'Não verificado',
  'security.password.label': 'Senha',
  'security.password.hint':
    'Mude quando quiser — mandamos um link de uso único em vez de pedir a senha antiga.',
  'security.password.action': 'Mudar a senha',
  'security.twoFactor.label': 'Verificação em duas etapas',
  'security.twoFactor.onHint':
    'Um código do aplicativo é solicitado ao entrar com e-mail e senha, a menos que este navegador seja confiável.',
  'security.twoFactor.offHint':
    'Some um código de seis dígitos de um aplicativo autenticador à sua senha.',
  'security.twoFactor.on': 'Ligada',
  'security.twoFactor.off': 'Desligada',
  'security.twoFactor.manage': 'Gerenciar',
  'security.twoFactor.enable': 'Ligar',
  'security.passkeys.label': 'Chaves de acesso',
  'security.passkeys.hint':
    'Entre com a digital, o rosto ou uma chave de segurança, sem digitar nada.',
  'security.passkeys.action': 'Gerenciar as chaves de acesso',
  'security.session.title': 'Esta sessão',
  'security.session.description': 'O navegador em que você está lendo isto.',
  'security.session.label': 'Conectado como',
  'security.session.expires': 'Vence {date}',
  'security.session.expiresSoon': 'logo',
  'security.session.noExpiry': 'Nenhum vencimento registrado',
  'security.signOut.label': 'Sair',
  'security.signOut.hint':
    'Encerra esta sessão e leva você de volta à tela de acesso. Os outros dispositivos continuam conectados.',
  'security.signOut.pending': 'Saindo',
  'security.signOut.failed': 'Você não saiu',
  'security.signOut.failedBody': 'Confira sua conexão e tente de novo.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'As configurações de notificação não carregaram',
  'notifications.title': 'Notificações',
  'notifications.description':
    'Cada chave vale só para você. Desligar uma nunca impede o que aconteceu de acontecer — só impede que a gente conte.',
  'notifications.caption': 'Quais notificações chegam em cada canal',
  'notifications.event': 'Evento',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Essa preferência não foi salva',
  'notifications.saveFailedBody':
    'A chave voltou para onde estava. Confira sua conexão e tente de novo.',
  'notifications.channel.in_app': 'No aplicativo',
  'notifications.channel.in_app.hint': 'O sino da barra de cima',
  'notifications.channel.email': 'E-mail',
  'notifications.channel.email.hint': 'Para o endereço com que você entra',
  'notifications.channel.push': 'No celular',
  'notifications.channel.push.hint': 'Nos aparelhos onde você permitiu',
  'notifications.event.trip.invited': 'Convites de viagem',
  'notifications.event.trip.invited.hint':
    'Alguém coloca você em uma viagem que está planejando.',
  'notifications.event.trip.updated': 'Mudanças no roteiro',
  'notifications.event.trip.updated.hint':
    'Um dia, uma parada ou uma data muda em uma viagem sua.',
  'notifications.event.trip.starting_soon': 'Lembretes de partida',
  'notifications.event.trip.starting_soon.hint':
    'Um toque nos dias antes de a viagem começar.',
  'notifications.event.reservation.reminder': 'Lembretes de reserva',
  'notifications.event.reservation.reminder.hint':
    'Uma hospedagem, uma mesa ou um ingresso está chegando.',
  'notifications.event.expense.added': 'Gastos novos',
  'notifications.event.expense.added.hint':
    'Alguém lança dinheiro gasto em uma viagem compartilhada.',
  'notifications.event.expense.settled': 'Contas acertadas',
  'notifications.event.expense.settled.hint':
    'Um saldo do qual você fazia parte foi pago.',
  'notifications.event.list.assigned': 'Itens atribuídos',
  'notifications.event.list.assigned.hint':
    'Algo de uma lista de bagagem ou de tarefas passa a ser seu.',
  'notifications.event.collab.message': 'Conversa da viagem',
  'notifications.event.collab.message.hint':
    'Mensagens novas em uma viagem que você está fazendo.',
  'notifications.event.organization.invited': 'Convites para espaços',
  'notifications.event.organization.invited.hint':
    'Convidam você para um espaço de trabalho.',

  'notifications.event.billing.plan_changed': 'Mudanças de assinatura',
  'notifications.event.billing.plan_changed.hint':
    'Seu espaço de trabalho muda de plano.',
  'notifications.event.billing.invoice_paid': 'Recibos de pagamento',
  'notifications.event.billing.invoice_paid.hint':
    'Uma fatura do seu espaço de trabalho foi paga.',
  'notifications.event.billing.payment_failed': 'Problemas de pagamento',
  'notifications.event.billing.payment_failed.hint':
    'Uma cobrança do seu espaço de trabalho não foi concluída.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'O espaço de trabalho não carregou',
  'workspace.summary.description': 'Plano {plan} · criado em {date}',
  'workspace.summary.createdRecently': 'há pouco',
  'workspace.summary.billingAction': 'Plano e pagamento',
  'workspace.seats.label': 'Vagas usadas',
  'workspace.seats.value': '{used} de {limit}',
  'workspace.seats.note':
    'Convites em aberto ocupam vaga, então um espaço nunca passa do plano que paga.',
  'workspace.seatsFull.title': 'Todas as vagas deste plano estão ocupadas',
  'workspace.seatsFull.body':
    '{members} e {invitations} preenchem as {limit} vagas.',
  'workspace.seatsFull.action': 'Adicionar vagas',
  'workspace.members.count': {
    one: '{value} membro',
    many: '{value} membros',
    other: '{value} membros',
  },
  'workspace.invitations.count': {
    one: '{value} convite pendente',
    many: '{value} convites pendentes',
    other: '{value} convites pendentes',
  },
  'workspace.members.title': 'Membros',
  'workspace.members.description':
    'Todo mundo que vê as viagens, as contas e os arquivos deste espaço.',
  'workspace.members.tableLabel': 'Membros deste espaço de trabalho',
  'workspace.members.person': 'Pessoa',
  'workspace.members.role': 'Papel',
  'workspace.members.joined': 'Entrou em',
  'workspace.invitations.title': 'Convites',
  'workspace.invitations.description':
    'Pessoas convidadas que ainda não entraram.',
  'workspace.invitations.emptyTitle': 'Nenhum convite em aberto',
  'workspace.invitations.emptyBody':
    'Todo mundo convidado para este espaço já entrou.',
  'workspace.invitations.expires': 'Vence {date}',
  'workspace.invitations.expiresSoon': 'logo',
  'workspace.defaults.title': 'Padrões comuns',
  'workspace.defaults.description':
    'Com o que uma viagem nova e um membro novo começam. Qualquer pessoa pode mudar isso para si no próprio perfil.',
  'workspace.defaults.readOnly': 'Somente leitura',
  'workspace.defaults.saving': 'Salvando os padrões do espaço',
  'workspace.defaults.saved': 'Os padrões do espaço estão salvos',
  'workspace.defaults.saveFailed': 'Os padrões do espaço não foram salvos',
  'workspace.defaults.saveFailedBody':
    'Só um proprietário ou um administrador pode mudar. Confira sua conexão e tente de novo.',
  'workspace.currency.label': 'Moeda padrão',
  'workspace.currency.hint': 'Viagens novas entram no orçamento nesta moeda.',
  'workspace.language.label': 'Idioma',
  'workspace.language.hint': 'O que lê quem não escolheu um idioma próprio.',
  'workspace.timezone.label': 'Fuso horário',
  'workspace.dateFormat.label': 'Formato de data',
  'workspace.weekStart.label': 'A semana começa em',
  'workspace.distance.label': 'Distância',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'O pagamento não carregou',
  'billing.loading': 'Carregando o plano e os recibos',
  'billing.status.none': 'Sem assinatura',
  'billing.status.trialing': 'Teste',
  'billing.status.active': 'Ativa',
  'billing.status.past_due': 'Pagamento recusado',
  'billing.status.unpaid': 'Não paga',
  'billing.status.paused': 'Pausada',
  'billing.status.canceled': 'Cancelada',
  'billing.status.incomplete': 'Incompleta',
  'billing.status.incomplete_expired': 'Vencida',

  'billing.return.pending': 'Verificando a alteração do plano',
  'billing.return.checking': 'Verificando o faturamento',
  'billing.return.confirmed': 'Plano confirmado',
  'billing.return.scheduled': 'Alteração do plano agendada',
  'billing.return.delayed': 'A confirmação está demorando mais',
  'billing.return.body':
    'Atualize para verificar novamente. Se a alteração continuar sem confirmação, entre em contato com o suporte.',
  'billing.return.scheduledBody':
    'A alteração entra em vigor em {date}. Seu plano atual permanece válido até lá. Isso não confirma alterações no número de vagas.',

  'billing.checkout.cancelledTitle': 'Pagamento cancelado',
  'billing.checkout.cancelledBody': 'Nada foi cobrado e seu plano não mudou.',
  'billing.portal.backTitle': 'De volta da Polar',
  'billing.portal.backBody':
    'O que você mudou lá chega aqui assim que a Polar confirmar.',
  'billing.refresh': 'Atualizar',
  'billing.readOnly.title': 'Você é membro deste espaço de trabalho',
  'billing.readOnly.body':
    'Só um proprietário ou um administrador pode mexer na assinatura. Para você, tudo abaixo é somente leitura.',

  'billing.hero.label': 'Plano atual',
  'billing.hero.endsAtPeriod': 'Termina no fim do período',
  'billing.hero.perYear': '/ ano',
  'billing.hero.perMonth': '/ mês',
  'billing.hero.freeAllowance': '{trips} viagens, um viajante',
  'billing.hero.perSeatLine': '{seats} membros × {price}',
  'billing.hero.singleTraveller': 'Um viajante',
  'billing.price.free': 'Grátis',
  'billing.provider.opening': 'Abrindo a Polar',
  'billing.renewal.trialEndsToday':
    'Seu teste termina hoje. A primeira cobrança vem em seguida, a menos que você cancele antes.',
  'billing.renewal.trialEndsIn': {
    one: 'Seu teste termina em {value} dia e depois vem a primeira cobrança, a menos que você cancele antes.',
    many: 'Seu teste termina em {value} dias e depois vem a primeira cobrança, a menos que você cancele antes.',
    other:
      'Seu teste termina em {value} dias e depois vem a primeira cobrança, a menos que você cancele antes.',
  },
  'billing.renewal.trialEnded': 'Seu teste terminou.',
  'billing.renewal.endsNoDate':
    'Este plano está marcado para terminar e não vai renovar.',
  'billing.renewal.endsOn':
    'Este plano termina em {date}. Nada é apagado — os módulos pagos apenas travam.',
  'billing.renewal.pastDue':
    'O último pagamento não passou. Atualize o cartão para não perder os módulos pagos.',
  'billing.renewal.unpaid':
    'Esta assinatura está sem pagamento e os módulos pagos estão travados.',
  'billing.renewal.paused':
    'Esta assinatura está pausada. Retome quando estiver pronto para viajar de novo.',
  'billing.renewal.lapsed':
    'Escolha um plano abaixo para destravar de novo as reservas e o diário.',
  'billing.renewal.incomplete':
    'A Polar ainda espera a confirmação deste pagamento.',
  'billing.renewal.free':
    'Duas viagens por vez, por nossa conta. Mude de plano quando ficar apertado.',
  'billing.renewal.auto': 'Renova sozinho.',
  'billing.renewal.renewsOn': 'Renova em {date}.',

  'billing.usage.title': 'Uso',
  'billing.usage.description':
    'Contado ao vivo, então nenhum medidor fica velho. Os limites seguem o plano em vigor agora.',
  'billing.quota.seats': 'Membros',
  'billing.quota.trips': 'Viagens',
  'billing.quota.storageBytes': 'Armazenamento',
  'billing.quota.unlimited': 'Ilimitado',
  'billing.quota.places': 'Lugares',
  'billing.quota.placesHint': 'Em todas as viagens deste espaço de trabalho',
  'billing.quota.exhausted.places': 'A cota de lugares foi esgotada',
  'billing.quota.over.places': 'Limite de lugares excedido em {value}',
  'billing.quota.noLimit': 'Este plano não põe limite',
  'billing.quota.used': '{quota} em uso',
  'billing.quota.value': '{used} de {limit}',
  'billing.quota.over.seats': {
    one: '{value} vaga acima do limite deste plano',
    many: '{value} vagas acima do limite deste plano',
    other: '{value} vagas acima do limite deste plano',
  },
  'billing.quota.over.trips': {
    one: '{value} espaço de viagem acima do limite deste plano',
    many: '{value} espaços de viagem acima do limite deste plano',
    other: '{value} espaços de viagem acima do limite deste plano',
  },
  'billing.quota.over.storage': '{value} acima do limite deste plano',
  'billing.quota.exhausted.seats': 'Todas as vagas deste plano estão ocupadas',
  'billing.quota.exhausted.trips':
    'Todos os espaços de viagem deste plano estão em uso',
  'billing.quota.exhausted.storage': 'O armazenamento deste plano está cheio',
  'billing.quota.left': 'Resta {value}',

  'billing.plans.title': 'Planos',
  'billing.plans.description':
    'Mude de plano quando quiser. Subir de plano é calculado por dia; descer espera o fim do período que você já pagou.',
  'billing.interval.label': 'Período de cobrança',
  'billing.interval.monthly': 'Mensal',
  'billing.interval.yearly': 'Anual',
  'billing.plan.free.name': 'Grátis',
  'billing.plan.free.tagline': 'Planeje suas duas próximas viagens',
  'billing.plan.free.feature.trips': 'Duas viagens por vez e até 150 lugares',
  'billing.plan.free.feature.itinerary': 'Roteiro dia a dia e mapa',
  'billing.plan.free.feature.lists': 'Listas de bagagem e orçamentos simples',
  'billing.plan.free.feature.atlas':
    'O mapa-múndi que marca onde você já esteve',
  'billing.plan.solo.name': 'Sozinho',
  'billing.plan.solo.tagline': 'Para quem planeja tudo',
  'billing.plan.solo.feature.trips': 'Viagens e lugares sem limite',
  'billing.plan.solo.feature.modules':
    'Todos os módulos — reservas, diário, orçamentos, bagagem',
  'billing.plan.solo.feature.storage': '5 GB para fotos e documentos',
  'billing.plan.solo.feature.export': 'Exportação em PDF e para o calendário',
  'billing.plan.crew.name': 'Em grupo',
  'billing.plan.crew.tagline': 'Para famílias, amigos e times pequenos',
  'billing.plan.crew.feature.members': 'Até dez membros, cobrados por pessoa',
  'billing.plan.crew.feature.realtime':
    'Colaboração ao vivo, com os cursores de todo mundo',
  'billing.plan.crew.feature.everything':
    'Viagens e lugares sem limite e todos os módulos',
  'billing.plan.crew.feature.storage':
    'Espaço compartilhado para as fotos e os documentos de todo mundo',

  'billing.plan.current': 'Plano atual',
  'billing.plan.currentBadge': 'Atual',
  'billing.plan.popular': 'O mais escolhido',
  'billing.plan.switchYearly': 'Mudar para anual',
  'billing.plan.switchMonthly': 'Mudar para mensal',
  'billing.plan.upgradeTo': 'Subir para {plan}',
  'billing.plan.changeTo': 'Trocar para {plan}',
  'billing.plan.perMemberMonth': '/ membro / mês',
  'billing.plan.perMonth': '/ mês',
  'billing.plan.alwaysFree': 'Sempre grátis, sem cartão',
  'billing.plan.billedYearly': '{amount} por ano',
  'billing.plan.billedMonthly': '{amount} por mês',
  'billing.plan.members': 'Membros',
  'billing.plan.membersHint': 'Mude quando quiser — a cobrança acompanha.',
  'billing.plan.seatOption': {
    one: '{value} membro',
    many: '{value} membros',
    other: '{value} membros',
  },

  'billing.invoices.number': 'Fatura',
  'billing.invoices.date': 'Data',
  'billing.invoices.amount': 'Valor',
  'billing.invoices.status': 'Situação',
  'billing.invoice.paid': 'Paga',
  'billing.invoice.draft': 'Rascunho',
  'billing.invoice.void': 'Anulada',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'O provedor de pagamento recusou essa solicitação. Tente de novo em um instante.',
  'billing.failure.reference': 'Referência para o suporte: {reference}',
  'billing.failure.forbidden':
    'Sua função não permite isso na cobrança deste espaço de trabalho. Peça a um proprietário ou administrador.',
  'billing.failure.providerRefused':
    'O Polar não aceitou essa alteração. Compare o número de assentos com seus membros e tente de novo, ou use o portal de cobrança.',
  'billing.failure.rateLimited':
    'O Polar está ocupado agora. Nada foi alterado. Tente de novo em um minuto.',
  'billing.failure.notConnected':
    'A cobrança ainda não está conectada nesta implantação, então nada foi alterado. Fale com o suporte.',
  'billing.failure.orderNotInvoiceable':
    'O Polar não consegue emitir uma fatura para este pedido. Se faltar o nome ou o endereço de cobrança, adicione-os no portal de cobrança e tente de novo; caso contrário, fale com o suporte.',
  'billing.discount.toggle': 'Tem um código promocional?',
  'billing.discount.label': 'Código promocional',
  'billing.discount.hint': 'Aplicado ao plano que você escolher em seguida.',
  'billing.discount.hintCurrent':
    'Aplique ao seu plano atual ou escolha um plano abaixo.',
  'billing.discount.applyCurrent': 'Aplicar ao plano atual',
  'billing.discount.applying': 'Aplicando o código…',
  'billing.discount.invalidFormat':
    'Os códigos têm de 3 a 64 letras e números.',
  'billing.discount.rejected.invalid':
    'Esse código não é válido. Confira e tente de novo.',
  'billing.discount.rejected.rateLimited':
    'Códigos demais tentados. Tente de novo daqui a uma hora.',
  'billing.discount.rejected.notApplicable':
    'Esse código não vale para este plano.',
  'billing.discount.rejected.busy':
    'Não é possível verificar códigos agora. Tente de novo daqui a um minuto.',
  'billing.discount.nextRenewal':
    'Seu código promocional vale a partir da próxima renovação.',
  'billing.discount.appliedTitle': 'Código promocional aplicado',
  'billing.hero.manage': 'Gerenciar cobrança',
  'billing.hero.manageHint':
    'Cartões, endereço de cobrança, CNPJ, recibos e cancelamento ficam na Polar, que emite a nota.',
  'billing.hero.manageHintNone':
    'Ainda não há perfil de cobrança. Escolher um plano pago abaixo cria um, e daí em diante o portal abre.',
  'billing.portal.opening': 'Abrindo o portal de cobrança',
  'billing.plan.notApplied': 'Essa mudança não foi aplicada',
  'billing.plan.cancelInPortal': 'Cancelar no portal',
  'billing.plan.seatsOverMax': {
    one: 'Este espaço tem {members} membros e o {plan} cobra no máximo {max}. Remova {value} membro antes de trocar.',
    many: 'Este espaço tem {members} membros e o {plan} cobra no máximo {max}. Remova {value} membros antes de trocar.',
    other:
      'Este espaço tem {members} membros e o {plan} cobra no máximo {max}. Remova {value} membros antes de trocar.',
  },
  'billing.plan.seatsBelowMembers':
    'Você tem {members} membros. Escolha ao menos essa quantidade de assentos: a Polar recusa uma assinatura com menos assentos do que atribuições.',
  'billing.orders.title': 'Pedidos',
  'billing.orders.description':
    'Todos os pedidos deste espaço, do mais recente ao mais antigo.',
  'billing.orders.receipts': 'Todos os recibos',
  'billing.orders.unavailableTitle': 'Os pedidos não estão carregando',
  'billing.orders.unavailableBody':
    'A Polar não respondeu a tempo para o histórico. Tudo acima está atualizado — tente em um instante ou veja o registro completo no portal de cobrança.',
  'billing.orders.emptyTitle': 'Nenhum pedido ainda',
  'billing.orders.emptyCustomer':
    'A primeira fatura aparece aqui assim que um período de cobrança fecha.',
  'billing.orders.emptyNoCustomer':
    'Este espaço nunca foi cobrado. Escolha um plano pago e as faturas se juntam aqui.',
  'billing.orders.tableLabel': 'Histórico de pedidos',
  'billing.orders.document': 'Documento',
  'billing.orders.dateUnknown': 'Data desconhecida',
  'billing.order.pending': 'Pendente',
  'billing.order.refunded': 'Reembolsado',
  'billing.order.partiallyRefunded': 'Reembolsado em parte',
  'billing.order.noInvoiceDraft':
    'Sem fatura enquanto o pedido for um rascunho',
  'billing.order.preparing': 'Preparando',
  'billing.order.renderingHint':
    'A Polar ainda está gerando a fatura {number}. O download volta em alguns segundos.',
  'billing.order.fetching': 'Buscando a fatura',
  'billing.order.generating': 'A Polar está preparando a fatura',
  'billing.order.pdfLabel': 'Fatura {number} em PDF',
  'billing.order.stillWritingTitle':
    'A Polar ainda está escrevendo essa fatura',
  'billing.order.stillWritingBody':
    'A fatura {number} está sendo gerada. O download volta sozinho em alguns segundos.',
  'billing.order.openFailed': 'Essa fatura não abriu',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Conta',
  'passkeys.page.title': 'Chaves de acesso',
  'passkeys.page.description':
    'Uma chave de acesso permite entrar com a digital, o rosto ou uma chave de segurança, sem digitar nada.',
  'passkeys.page.back': 'Voltar para segurança',
  'passkeys.list.label': 'Suas chaves de acesso',
  'passkeys.add.action': 'Adicionar uma chave de acesso',
  'passkeys.add.loading': 'Aguardando o seu dispositivo',
  'passkeys.add.added': 'Chave de acesso adicionada',
  'passkeys.add.dismissed': 'Nenhuma chave de acesso foi adicionada',
  'passkeys.add.exists':
    'Este dispositivo já tem uma chave de acesso para a sua conta',
  'passkeys.add.failed': 'A chave de acesso não foi adicionada. Tente de novo.',
  'passkeys.add.stale':
    'Para a sua segurança, gerenciar as chaves de acesso exige um login recente. Se você escolher “Entrar de novo”, sua sessão será encerrada primeiro e depois você irá para a página de login.',
  'passkeys.error.sessionEnded':
    'Sua sessão terminou. Entre de novo para continuar gerenciando suas chaves de acesso.',
  'passkeys.signInAgain': 'Entrar de novo',
  'passkeys.add.limit':
    'Você atingiu o limite de {value} chaves de acesso. Remova uma para adicionar outra.',
  'passkeys.add.unsupported':
    'Este navegador não consegue criar chaves de acesso. Tente outro navegador ou dispositivo.',
  'passkeys.empty.title': 'Nenhuma chave de acesso ainda',
  'passkeys.empty.body':
    'Adicione uma e entre com a digital, o rosto ou uma chave de segurança, sem digitar nada.',
  'passkeys.row.fallbackName': 'Chave de acesso · adicionada em {date}',
  'passkeys.row.added': 'Adicionada em {date}',
  'passkeys.row.lastUsed': 'Último uso em {date}',
  'passkeys.row.neverUsed': 'Ainda não usada para entrar',
  'passkeys.badge.synced': 'Sincronizada',
  'passkeys.badge.singleDevice': 'Em um só dispositivo',
  'passkeys.error.title': 'Suas chaves de acesso não carregaram',
  'passkeys.error.retry': 'Tentar de novo',
  'passkeys.error.rateLimited':
    'Tentativas demais. Tente de novo em alguns minutos.',
  'passkeys.error.generic': 'Verifique sua conexão e tente de novo.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Renomear {name}',
  'passkeys.rename.fieldLabel': 'Dê um nome a esta chave de acesso',
  'passkeys.rename.placeholder': 'Dê um nome, como Celular do trabalho',
  'passkeys.rename.saving': 'Salvando o nome',
  'passkeys.rename.saved': 'Nome salvo',
  'passkeys.rename.cancel': 'Cancelar',
  'passkeys.rename.save': 'Salvar',
  'passkeys.rename.failed': 'O nome não foi salvo. Tente novamente.',
  'passkeys.rename.missing':
    'O nome não foi salvo. Recarregue a página e confira a lista de chaves de acesso.',
  'passkeys.rename.unknown':
    'Não foi possível confirmar se o nome foi salvo. Recarregue a página e confira a lista de chaves de acesso.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Remover {name}',
  'passkeys.delete.title': 'Remover esta chave de acesso?',
  'passkeys.delete.body': 'Você não poderá mais entrar nesta conta com {name}.',
  'passkeys.delete.password': 'Senha',
  'passkeys.delete.passwordHint': 'Digite a sua senha para confirmar.',
  'passkeys.delete.unnamed': 'esta chave de acesso sem nome',
  'passkeys.delete.savedEntry':
    'Uma entrada salva pode permanecer no seu dispositivo ou no gerenciador de senhas.',
  'passkeys.delete.confirmOnly':
    'Você ainda pode usar os outros métodos de login configurados. Para remover uma chave de acesso, você precisa ter feito login recentemente. Se a sessão for antiga, será preciso entrar novamente.',
  'passkeys.delete.impersonated':
    'Você não pode remover uma chave de acesso enquanto atua em nome de outra conta.',
  'passkeys.delete.refreshed':
    'Essa chave de acesso não estava disponível. A lista foi atualizada.',
  'passkeys.delete.unknown':
    'Não foi possível confirmar a remoção. A lista de chaves de acesso foi atualizada.',
  'passkeys.delete.confirm': 'Remover chave de acesso',
  'passkeys.delete.cancel': 'Cancelar',
  'passkeys.delete.wrongPassword': 'Essa senha não está correta.',
  'passkeys.delete.stale':
    'Para a sua segurança, remover uma chave de acesso exige um login recente. Se você escolher “Entrar de novo”, sua sessão será encerrada primeiro e depois você irá para a página de login.',
  'passkeys.delete.removed': 'Chave de acesso removida',
  'passkeys.delete.failed':
    'A chave de acesso não foi removida. Tente de novo.',
  'passkeys.delete.removing': 'Removendo a chave de acesso',
  'passkeys.delete.passwordRequired':
    'Digite a sua senha para remover esta chave de acesso.',
  'workspace.departure.leave': 'Sair do espaço de trabalho',
  'workspace.departure.remove': 'Remover membro',
  'workspace.departure.title': 'Encerrar a participação em {workspace}?',
  'workspace.departure.body':
    '{name} perderá o acesso a {workspace}. A conta e as viagens e os registros de custos mantidos permanecerão.',
  'workspace.departure.cancel': 'Cancelar',
  'workspace.departure.pending': 'Encerrando participação…',
  'workspace.departure.lastOwner':
    'Torne outro membro proprietário antes de sair ou remover este proprietário.',
  'workspace.departure.notPermitted':
    'Sua função atual não permite remover este membro. Atualize a lista de membros antes de tentar novamente.',
  'workspace.departure.notFound':
    'Esta pessoa não é mais membro deste espaço de trabalho.',
  'workspace.departure.impersonated':
    'Pare de representar outro usuário antes de alterar a participação no espaço de trabalho.',
  'workspace.departure.failed':
    'Não foi possível confirmar o resultado. Recarregue o espaço de trabalho antes de tentar novamente.',
  'workspace.departure.removed': 'Membro removido',
  'workspace.departure.reload': 'Recarregar espaço de trabalho',
  'workspace.departure.activationFailed':
    'Você saiu deste espaço de trabalho. Abra o próximo para continuar.',
  'workspace.departure.recover': 'Abrir o próximo espaço',
  'twoFactor.back': 'Voltar à segurança',
  'twoFactor.title': 'Autenticação de dois fatores',
  'twoFactor.description':
    'Adicione uma segunda etapa ao entrar com e-mail e senha.',
  'twoFactor.error':
    'Não foi possível carregar suas configurações de dois fatores.',
  'twoFactor.steps.label': 'Configurar dois fatores',
  'twoFactor.steps.password': 'Confirme sua identidade',
  'twoFactor.steps.key': 'Adicione ao aplicativo autenticador',
  'twoFactor.steps.confirm': 'Digite um código',
  'twoFactor.steps.state.done': 'Concluído',
  'twoFactor.steps.state.current': 'Etapa atual',
  'twoFactor.steps.state.todo': 'Não iniciado',
  'twoFactor.password.label': 'Sua senha',
  'twoFactor.password.hint':
    'Pedimos novamente antes de mudar como você entra.',
  'twoFactor.password.submit': 'Continuar',
  'twoFactor.password.pending': 'Configurando',
  'twoFactor.password.invalid': 'Essa senha está incorreta.',
  'twoFactor.key.intro':
    'Adicione esta nova chave ao autenticador e confirme um código. Seu método de login atual não muda até a confirmação.',
  'twoFactor.key.matrixLabel':
    'Código de configuração. A mesma chave está disponível como texto',
  'twoFactor.key.matrixFailed':
    'Não foi possível gerar um código para esta chave. Digite a chave de configuração no seu aplicativo.',
  'twoFactor.key.label': 'Chave de configuração',
  'twoFactor.key.copy': 'Copiar chave',
  'twoFactor.key.copied': 'Chave copiada',
  'twoFactor.key.copyFailed':
    'O navegador não copiou a chave. Selecione e copie manualmente.',
  'twoFactor.key.open': 'Abrir no aplicativo autenticador',
  'twoFactor.key.startOver': 'Recomeçar',
  'twoFactor.key.startOverHint':
    'Descartar esta configuração não muda seu método de login atual.',
  'twoFactor.key.next': 'Já adicionei',
  'twoFactor.code.label': 'Código do aplicativo',
  'twoFactor.code.submit': 'Ativar dois fatores',
  'twoFactor.code.pending': 'Verificando',
  'twoFactor.code.invalid':
    'O código não corresponde. Confira o horário do celular e digite o código mais recente do aplicativo.',
  'twoFactor.rateLimited.title': 'Muitas tentativas em pouco tempo',
  'twoFactor.rateLimited.password':
    'Aguarde até que esta ação esteja disponível novamente e tente outra vez. O que você digitou foi mantido.',
  'twoFactor.rateLimited.code':
    'Aguarde até que esta ação esteja disponível novamente e tente outra vez. O que você digitou foi mantido.',
  'twoFactor.codes.title': 'Seus códigos de backup',
  'twoFactor.codes.body':
    'Cada código funciona uma vez se você perder o celular. Eles só aparecem agora, então guarde em um lugar seguro.',
  'twoFactor.codes.copyAll': 'Copiar todos',
  'twoFactor.codes.copied': 'Códigos de backup copiados',
  'twoFactor.codes.download': 'Baixar como arquivo de texto',
  'twoFactor.codes.copyFailed':
    'O navegador não copiou os códigos. Selecione e copie manualmente.',
  'twoFactor.codes.stored': 'Guardei estes códigos de backup',
  'twoFactor.codes.done': 'Pronto',
  'twoFactor.codes.gate': 'Marque a caixa para continuar.',
  'twoFactor.codes.lost':
    'Se sair desta página antes, você poderá criar um novo conjunto aqui. O antigo deixará de funcionar.',
  'twoFactor.codes.leave.title': 'Sair sem guardar seus códigos?',
  'twoFactor.codes.leave.body':
    'Seus códigos de backup aparecem uma única vez. Se sair agora, você poderá criar um novo conjunto aqui. O antigo deixará de funcionar.',
  'twoFactor.codes.leave.stay': 'Ficar aqui',
  'twoFactor.codes.leave.go': 'Sair',
  'twoFactor.on.title': 'Dois fatores ativados',
  'twoFactor.codes.remaining': {
    one: 'Resta {value} código de backup',
    many: 'Restam {value} códigos de backup',
    other: 'Restam {value} códigos de backup',
  },
  'twoFactor.codes.none':
    'Você não tem mais códigos de backup. Gere um novo conjunto enquanto ainda puder usar seu app autenticador.',
  'twoFactor.codes.failed':
    'Não conseguimos verificar seus códigos de backup. Tente novamente.',
  'twoFactor.codes.checking': 'Verificando seus códigos de backup',
  'twoFactor.codes.generate': 'Gerar novos códigos de backup',
  'twoFactor.codes.stale':
    'Entre novamente para ver quantos códigos de backup ainda restam.',
  'twoFactor.on.badge': 'Ativados',
  'twoFactor.on.body':
    'Pedimos um código do aplicativo ao entrar com e-mail e senha, a menos que este navegador seja confiável. Entrar com Google, Apple ou uma chave de acesso não pede código.',
  'twoFactor.replace.action': 'Substituir códigos de backup',
  'twoFactor.replace.title': 'Substituir seus códigos de backup?',
  'twoFactor.replace.body':
    'Você receberá um novo conjunto. O atual deixará de funcionar assim que continuar.',
  'twoFactor.replace.confirm': 'Substituir',
  'twoFactor.replace.pending': 'Substituindo',
  'twoFactor.nopassword.title': 'Defina uma senha primeiro',
  'twoFactor.nopassword.body':
    'Os dois fatores precisam de uma senha nesta conta. A próxima página pede seu e-mail e envia um link para defini-la. Definir a senha encerra todas as sessões. Entre novamente e volte aqui.',
  'twoFactor.nopassword.action': 'Definir uma senha',
  'twoFactor.setup.pending': 'Verificando',
  'twoFactor.off.action': 'Desativar autenticação de dois fatores',
  'twoFactor.off.title': 'Desativar autenticação de dois fatores?',
  'twoFactor.off.body':
    'Qualquer pessoa com sua senha poderá entrar sem um código.',
  'twoFactor.off.confirm': 'Desativar',
  'twoFactor.off.pending': 'Desativando',
  'twoFactor.off.cancel': 'Manter ativada',
  'security.other.label': 'Sair dos outros dispositivos',
  'security.other.description':
    'Os outros dispositivos precisarão entrar novamente. As conexões são fechadas de forma assíncrona; navegadores confiáveis, Google, Apple e chaves de acesso continuam disponíveis.',
  'security.other.committed':
    'Os outros dispositivos foram desconectados. Este dispositivo continua conectado.',
  'security.other.refused':
    'Esta operação não fez alterações. Entre novamente e confirme em até cinco minutos.',
  'security.other.unknown':
    'O resultado é desconhecido. Verifique o status antes de iniciar outra operação.',
  'security.other.pending':
    'As outras sessões foram revogadas. As conexões podem demorar mais para fechar.',
  'security.other.check': 'Verificar status',
  'twoFactor.security.effect':
    'Esta alteração encerra as sessões dos outros dispositivos e remove a confiança anterior nos navegadores. Este dispositivo recebe uma nova sessão.',
  'twoFactor.security.currentStep':
    'Use o código atual do autenticador. Aguarde um novo código se já o usou para uma alteração de segurança.',
  'twoFactor.security.invalidProof':
    'Este código é inválido ou já foi usado. Digite um novo código do autenticador ou um código de backup não utilizado.',
  'twoFactor.security.replace': 'Substituir autenticador',
  'twoFactor.security.codesLost':
    'A alteração foi concluída, mas os novos códigos de backup não podem ser exibidos novamente. Entre novamente para verificar as configurações.',
  'twoFactor.security.changed': 'Suas configurações de segurança mudaram.',
  'twoFactor.security.fresh':
    'Entre novamente e confirme esta alteração de segurança em até cinco minutos.',
  'twoFactor.security.expired':
    'Esta configuração expirou. Comece novamente; seu autenticador ativo não mudou.',
  'twoFactor.security.stale':
    'Seu estado de segurança mudou. Recarregue antes de iniciar outra alteração.',
  'twoFactor.security.upgrade':
    'Atualize esta página para usar as novas verificações de segurança.',
  'twoFactor.security.unavailable':
    'As alterações de segurança estão indisponíveis. Recarregue para verificar novamente.',
  'workspace.delete.email.deleted': 'Espaço de trabalho excluído',
  'workspace.delete.email.receipt':
    '{name} foi excluído permanentemente. Sua conta continua ativa.',
  'workspace.delete.email.refused': 'Exclusão do espaço recusada',
  'workspace.delete.email.refusal': 'Não foi possível excluir {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Não foi possível verificar o faturamento. Tente novamente.',
  'workspace.delete.email.live-subscription':
    'Uma assinatura em vigor impede a exclusão.',
  'workspace.delete.email.has-other-members':
    'Ainda existem outros membros neste espaço.',
  'workspace.delete.email.footer':
    'Você solicitou a exclusão deste espaço de trabalho.',

  'taxonomy.title': 'Categorias de lugares',
  'taxonomy.description': 'Organize os lugares deste espaço de trabalho.',
  'taxonomy.addCategory': 'Adicionar categoria',
  'taxonomy.readOnly':
    'Proprietários e administradores do espaço podem gerenciar categorias.',
  'taxonomy.empty':
    'Ainda não há categorias. Os lugares podem ficar sem categoria.',
  'taxonomy.placeCount': 'Lugares: {count}',
  'taxonomy.moveUp': 'Mover {name} para cima',
  'taxonomy.moveDown': 'Mover {name} para baixo',
  'taxonomy.rename': 'Renomear {name}',
  'taxonomy.delete': 'Excluir {name}',
  'taxonomy.deleteTitle': 'Excluir a categoria {name}?',
  'taxonomy.deleteImpact': 'Lugares que ficarão sem categoria: {count}.',
  'taxonomy.deletePreserves':
    'Os lugares serão mantidos. A quantidade pode mudar enquanto outras pessoas editam. Lugares salvos com esta categoria também ficarão sem categoria.',
  'taxonomy.loadFailed':
    'Não foi possível carregar as categorias. Tente novamente.',
  'taxonomy.unknownOutcome': 'Verificando se a alteração foi salva.',
  'taxonomy.reconcileFailed':
    'Não foi possível confirmar o estado salvo. Recarregue antes de tentar novamente.',
  'taxonomy.stale':
    'As categorias mudaram durante a edição. Confira a lista atual.',
  'taxonomy.permissionChanged':
    'Sua permissão no espaço mudou. Você ainda pode visualizar as categorias.',
  'taxonomy.usage': '{used} de {limit} vagas de categorias e etiquetas usadas',
  'taxonomy.unlimited':
    'Vagas de categorias e etiquetas usadas: {used}. Sem limite.',
  'taxonomy.limitReached':
    'Limite de categorias e etiquetas atingido. Remova uma entrada não usada antes de adicionar outra.',
  'taxonomy.moved': '{name} foi movido.',
  'taxonomy.saved': 'Categoria salva.',
  'taxonomy.deleted': 'Categoria excluída. Os lugares foram mantidos.',
  'taxonomy.reload': 'Recarregar',
  'taxonomy.review':
    'Confira a lista atual antes de tentar novamente. Seu rascunho foi mantido.',
  'taxonomy.colourInvalid': 'Digite uma cor hexadecimal, como #3b82f6.',
  'taxonomy.categoryRemoved':
    'Esta categoria foi removida. Escolha outra ou deixe o lugar sem categoria.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Manual',
  'help.eyebrow': 'Manual',
  'help.title': 'Como usar o planned.travel',
  'help.description': 'Como as telas se encaixam, em palavras simples.',
  'help.search.label': 'Encontre um artigo pelo título',
  'help.search.placeholder': 'Pesquisar por título',
  'help.search.count': {
    one: '{count} artigo',
    many: '{count} artigos',
    other: '{count} artigos',
  },
  'help.search.clear': 'Limpar pesquisa',
  'help.empty.title': 'Nada corresponde a isso',
  'help.empty.body':
    'Tente uma palavra mais curta ou limpe a pesquisa para ver todos os artigos.',
  'help.contents': 'Sumário',
  'help.contents.label': 'Sumário do manual',
  'help.next': 'A seguir: {title}',
  'help.anchor.copy': 'Copiar link para {section}',
  'help.anchor.copied': 'Link copiado',
  'help.anchor.failed':
    'Não foi possível copiar o link. A barra de endereço agora aponta para esta seção.',
  'help.notFound.title': 'Esse artigo não existe',
  'help.notFound.body':
    'O link pode ser antigo ou ter sido digitado errado. O manual tem a lista atual.',
  'help.notFound.back': 'Voltar ao manual',
  'help.error': 'O manual não carregou',
  'help.article.getting-started.title': 'Primeiros passos',
  'help.article.getting-started.summary':
    'Seu espaço de trabalho, sua primeira viagem e onde fica cada coisa.',
  'help.article.getting-started.intro':
    'O planned.travel guarda a viagem em um só lugar: os dias, as reservas, a bagagem e o dinheiro.',
  'help.article.getting-started.workspace.heading':
    'Seu espaço de trabalho e suas viagens',
  'help.article.getting-started.workspace.body':
    'Tudo o que você planeja fica em um espaço de trabalho, e cada viagem pertence a exatamente um. Uma viagem nova só é visível para os membros dela até que a visibilidade seja alterada.',
  'help.article.getting-started.workspace.switch':
    'Você trabalha em um espaço de trabalho por vez. O menu da conta lista aqueles de que você participa, para alternar entre eles ou criar outro.',
  'help.article.getting-started.trip.heading': 'Como começar uma viagem',
  'help.article.getting-started.trip.open.title': 'Abra suas viagens',
  'help.article.getting-started.trip.open.detail':
    'Escolha Minhas viagens na navegação e depois Todas as viagens. Se você ainda não tem viagens, a primeira tela convida a começar uma.',
  'help.article.getting-started.trip.new.title': 'Escolha Nova viagem',
  'help.article.getting-started.trip.new.detail':
    'Dê um nome à viagem. É só disso que ela precisa: o destino, as datas e a moeda do orçamento podem esperar.',
  'help.article.getting-started.trip.create.title': 'Crie a viagem',
  'help.article.getting-started.trip.create.detail':
    'Escolha Criar viagem. Se você informou as datas, elas montam o roteiro dia a dia.',
  'help.article.getting-started.trip.undated.title': 'Ainda sem datas?',
  'help.article.getting-started.trip.undated.body':
    'Uma viagem sem datas ainda tem dias numerados, então você pode começar a planejar antes de reservar qualquer coisa.',
  'help.article.getting-started.around.heading': 'Como se orientar',
  'help.article.getting-started.around.body':
    'Quatro seções ficam sempre na navegação, no topo em uma tela larga e no rodapé no celular:',
  'help.article.getting-started.around.trips':
    'Minhas viagens: o que vem por aí e todas as viagens que você está planejando.',
  'help.article.getting-started.around.vacay':
    'Férias: os dias em que você está fora, comparados com os de todo mundo.',
  'help.article.getting-started.around.atlas':
    'Mapa-múndi: um mapa dos países onde você já esteve.',
  'help.article.getting-started.around.journey':
    'Diário: um diário de viagem feito a partir das suas viagens.',
  'help.article.getting-started.around.tabs':
    'Dentro de uma viagem, as abas são Roteiro, Deslocamentos, Reservas, Listas, Gastos, Arquivos e Grupo.',
  'help.article.getting-started.around.menu':
    'O menu da conta, atrás da sua foto, reúne Configurações, Plano e pagamento e este manual.',
  'help.article.getting-started.next.heading': 'Para onde ir agora',
  'help.article.getting-started.next.trips.label': 'Suas viagens',
  'help.article.getting-started.next.trips.description':
    'Veja todas as viagens ou comece uma nova.',
  'help.article.getting-started.next.settings.label': 'Configurações',
  'help.article.getting-started.next.settings.description':
    'Seu perfil, idioma, aparência e notificações.',
  'help.article.planning-a-trip-day-by-day.title':
    'Planejando uma viagem dia a dia',
  'help.article.planning-a-trip-day-by-day.summary':
    'Adicione lugares, defina um dia para eles e mantenha notas e deslocamentos junto.',
  'help.article.planning-a-trip-day-by-day.intro':
    'A aba Roteiro de uma viagem a organiza um dia de cada vez, ao lado de um mapa e de um painel com os lugares que você reuniu.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Dias e paradas',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Cada dia tem uma única lista, na ordem em que você vai segui-la: paradas, notas e deslocamentos. Uma parada é um lugar que você colocou em um dia.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Um lugar sem dia fica esperando no painel Lugares até você definir um.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Quem pode alterar o roteiro',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'O dono e os editores da viagem podem alterá-lo. As demais pessoas podem apenas ler, e uma viagem arquivada é somente leitura.',
  'help.article.planning-a-trip-day-by-day.add.heading':
    'Como adicionar um lugar',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Escolha Adicionar um lugar',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Isso abre um formulário para o novo lugar.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Dê um nome',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Um nome basta para começar. Você pode definir a posição depois.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Escolha um dia ou deixe sem planejamento',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Com um dia, ele vira uma parada nesse dia. Sem um dia, continua no painel Lugares.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Para começar pelo mapa, abra o menu ao lado de Adicionar um lugar, escolha Colocar no mapa e marque o ponto.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Como mover itens entre os dias',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Arraste uma parada ou uma nota pela alça para reordená-la ou movê-la para outro dia. O menu de uma parada também oferece Mover para outro dia e Mover para sem planejamento.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Um lugar só pode aparecer uma vez em cada dia, e uma nota sempre pertence a um dia.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Com uma alça de reordenação em foco: pegue o item, mova-o com as teclas de seta e pressione novamente para soltar. Escape o devolve ao lugar.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Paradas com horário',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Se a nova posição contradisser o horário de um item, você será consultado antes. Ao movê-lo, o horário é apagado.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notas',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Escolha Adicionar uma nota em um dia para tudo o que não é um lugar, como um lembrete para retirar ingressos.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'O dia mostra a linha única da nota. Você pode acrescentar detalhes mais longos, um horário e um ícone.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Reservas e transporte no dia',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Selecione um dia para ver juntas as hospedagens, notas e reservas dele. Você pode adicionar uma hospedagem por ali.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Os deslocamentos que você adiciona na aba Deslocamentos aparecem nos dias em que acontecem. O dia de um deslocamento vem das datas dele, então altere-as nessa aba.',
  'help.article.getting-started.next.planning.label':
    'Planejando uma viagem dia a dia',
  'help.article.getting-started.next.planning.description':
    'Adicione lugares, organize seus dias e guarde notas.',
  'help.article.money-and-who-owes-what.title': 'Dinheiro e quem deve o quê',
  'help.article.money-and-who-owes-what.summary':
    'Anote quanto uma viagem custa, divida e veja quem deve a quem.',
  'help.article.money-and-who-owes-what.intro':
    'Abra uma viagem e escolha Gastos. Lá estão as despesas da viagem, com o que cada pessoa deve e tem a receber.',
  'help.article.money-and-who-owes-what.expense.heading':
    'Registrar uma despesa',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Escolha Adicionar despesa',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'O botão fica no topo da aba Gastos.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Diga para que foi',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Dê um nome e um valor. Você também pode definir a categoria e a data e adicionar uma observação.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Escolha quem pagou',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Pago por começa em Ninguém ainda. Escolha quem pagou, para que os outros fiquem devendo a essa pessoa, e depois escolha Adicionar despesa.',
  'help.article.money-and-who-owes-what.expense.change':
    'Você pode editar ou excluir uma despesa na própria linha. A exclusão não pode ser desfeita.',
  'help.article.money-and-who-owes-what.split.heading': 'Dividir',
  'help.article.money-and-who-owes-what.split.body':
    'Uma despesa nova é dividida igualmente entre todos da viagem. Desmarque quem não tem a ver com ela ou escolha outra forma de dividir.',
  'help.article.money-and-who-owes-what.split.equal':
    'Igualmente: todos os incluídos pagam o mesmo.',
  'help.article.money-and-who-owes-what.split.exact':
    'Exato: você digita o que cada pessoa deve, e os valores precisam somar o total.',
  'help.article.money-and-who-owes-what.split.shares':
    'Cotas: você dá pesos à divisão, por exemplo 2 cotas para um casal e 1 para cada um dos demais.',
  'help.article.money-and-who-owes-what.split.percent':
    'Porcentagem: você dá uma porcentagem a cada pessoa, e a soma precisa ser 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Moedas',
  'help.article.money-and-who-owes-what.currency.budget':
    'Toda viagem tem uma moeda do orçamento, escolhida quando é criada. Totais e saldos são nessa moeda.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Se você pagou em outra moeda, escolha-a na despesa e informe quanto deu na moeda do orçamento no seu extrato. Os dois valores são guardados, e a taxa entre eles não muda quando o câmbio muda. Se a viagem já tem uma taxa para essa moeda, o formulário sugere um valor que você pode alterar.',
  'help.article.money-and-who-owes-what.currency.display':
    'A Moeda de exibição acrescenta um segundo valor, aproximado, na moeda que você escolher, só para você. Um valor sem taxa registrada aparece como Não convertido.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Alterar a moeda do orçamento',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Só o dono da viagem pode fazer isso, na aba Gastos. O dono confirma uma única taxa, e os totais e saldos são convertidos por ela.',
  'help.article.money-and-who-owes-what.settle.heading': 'Acertar as contas',
  'help.article.money-and-who-owes-what.settle.body':
    'Acerto de contas sugere quem deve pagar a quem para todos ficarem quites. Saldos mostra a situação de cada pessoa.',
  'help.article.money-and-who-owes-what.settle.record':
    'Quando alguém pagar, escolha Acertar ao lado da sugestão, confira os dados e registre o pagamento. Para qualquer outro pagamento, escolha Adicionar pagamento.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Um pagamento não pode ser editado. Se estiver errado, exclua e registre de novo.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Nenhum dinheiro é movimentado',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Registrar um pagamento só atualiza os saldos. Quem envia o dinheiro é você, por transferência ou em espécie, por exemplo.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Quem pode alterar os gastos',
  'help.article.money-and-who-owes-what.roles.write':
    'Os donos e editores da viagem podem adicionar, editar e excluir despesas e registrar pagamentos.',
  'help.article.money-and-who-owes-what.roles.read':
    'Leitores, e membros do espaço de trabalho que veem a viagem sem participar dela, podem ler os gastos, mas não alterá-los. Em uma viagem arquivada, ninguém pode alterá-los até ela ser restaurada.',
  'help.article.getting-started.next.money.label': 'Dinheiro e quem deve o quê',
  'help.article.getting-started.next.money.description':
    'Registre gastos, divida e acerte as contas.',
  'help.article.packing-lists.title': 'Listas de bagagem',
  'help.article.packing-lists.summary':
    'Crie listas de bagagem e de tarefas, marque os itens e copie uma viagem.',
  'help.article.packing-lists.intro':
    'Abra uma viagem e escolha Listas. Lá estão as listas de bagagem e as tarefas da viagem.',
  'help.article.packing-lists.packs.heading': 'Bagagem e tarefas',
  'help.article.packing-lists.packs.add.title': 'Escolha Nova lista',
  'help.article.packing-lists.packs.add.detail':
    'O botão fica no topo da aba Listas.',
  'help.article.packing-lists.packs.shape.title': 'Diga para que serve a lista',
  'help.article.packing-lists.packs.shape.detail':
    'Dê um nome e escolha o tipo: Bagagem, A fazer, Compras ou Documentos. Em Pertence a, mantenha Todos na viagem ou escolha uma pessoa.',
  'help.article.packing-lists.packs.items.title': 'Adicione os itens',
  'help.article.packing-lists.packs.items.detail':
    'Digite um item no campo abaixo da lista e pressione Enter. O botão ao lado do campo abre o formulário completo, onde você define peso, grupo ou responsável.',
  'help.article.packing-lists.packs.groups':
    'Escolha Adicionar um grupo para organizar os itens sob títulos como Roupas. Uma lista de bagagem vazia também oferece Adicionar o kit inicial, com coisas comuns para começar.',
  'help.article.packing-lists.packs.templates':
    'Para usar uma lista de novo, escolha Salvar como modelo no menu dela. Todos no seu espaço de trabalho podem ver o modelo, e De um modelo adiciona a uma viagem uma nova lista a partir dele.',
  'help.article.packing-lists.packs.roles.title': 'Quem pode alterar as listas',
  'help.article.packing-lists.packs.roles.body':
    'O proprietário e os editores da viagem podem alterar as listas. Outras pessoas que veem a viagem podem lê-las. Em uma viagem arquivada, ninguém pode alterá-las até que ela seja restaurada.',
  'help.article.packing-lists.ticking.heading': 'Marcar itens',
  'help.article.packing-lists.ticking.body':
    'Marque a caixa ao lado de um item quando ele estiver na mala ou feito. Todos que abrem a lista veem a mesma marca, e a barra de progresso avança.',
  'help.article.packing-lists.ticking.filters':
    'Ainda a fazer e Feito filtram os itens pela marca. Compartilhadas mostra as listas de todos na viagem, e Minhas, as que pertencem a você.',
  'help.article.packing-lists.ticking.all':
    'O menu de uma lista tem Marcar tudo, Desmarcar tudo e Zerar para a próxima viagem, que mantém os itens e remove as marcas.',
  'help.article.packing-lists.copy.heading': 'Copiar uma viagem',
  'help.article.packing-lists.copy.body':
    'Em Minhas viagens, abra o menu de uma viagem e escolha Copiar. Dê um nome à cópia, defina as datas ou escolha Copiar sem datas e depois Copiar viagem. Qualquer pessoa que veja uma viagem pode copiá-la, e a cópia é dela.',
  'help.article.packing-lists.copy.carries':
    'Os dias, lugares, notas e listas são copiados, exceto as listas de tarefas. Uma lista copiada chega sem nada marcado e sem ninguém atribuído.',
  'help.article.packing-lists.copy.stays.title': 'O que fica para trás',
  'help.article.packing-lists.copy.stays.body':
    'Reservas, transportes, hospedagens, despesas, arquivos e as pessoas da viagem não são copiados.',
  'help.article.getting-started.next.packing.label': 'Listas de bagagem',
  'help.article.getting-started.next.packing.description':
    'Faça a mala, marque os itens e copie uma viagem.',
  'help.article.sharing-a-trip.title': 'Compartilhar uma viagem',
  'help.article.sharing-a-trip.summary':
    'Adicione pessoas a uma viagem, escolha o que elas podem fazer e decida quem pode vê-la.',
  'help.article.sharing-a-trip.intro':
    'Compartilhar, no topo de uma viagem, abre a tela Pessoas. Ela mostra quem está na viagem e quem pode encontrá-la.',
  'help.article.sharing-a-trip.members.heading':
    'Os membros da viagem e suas funções',
  'help.article.sharing-a-trip.members.body':
    'Um membro da viagem é uma pessoa com conta que faz parte dela. Cada membro tem uma só função.',
  'help.article.sharing-a-trip.members.owner':
    'Proprietário: faz tudo o que faz quem pode editar e também muda os dados da viagem, arquiva ou exclui a viagem e gerencia as pessoas.',
  'help.article.sharing-a-trip.members.editor':
    'Pode editar: muda o plano e os gastos e participa da conversa, das notas e das enquetes da viagem.',
  'help.article.sharing-a-trip.members.viewer':
    'Pode ver: lê a viagem, inclusive os gastos e a conversa, mas não muda nada.',
  'help.article.sharing-a-trip.members.add':
    'Para adicionar alguém, um proprietário vai em Adicionar alguém, encontra uma pessoa do espaço de trabalho, escolhe uma função em Entra como e depois Adicionar à viagem.',
  'help.article.sharing-a-trip.members.change':
    'Um proprietário pode mudar a função de um membro ou removê-lo da lista. Uma viagem pode ter vários proprietários.',
  'help.article.sharing-a-trip.members.link':
    'Um proprietário também pode criar um link de convite. Quem é do espaço de trabalho e abre o link pode entrar para ver ou editar, nunca como proprietário. Ao substituir ou desativar o link, as cópias já enviadas deixam de funcionar.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Alguém de fora do espaço de trabalho',
  'help.article.sharing-a-trip.members.workspace.body':
    'Só pessoas do seu espaço de trabalho podem ser membros de uma viagem. Antes, um proprietário ou administrador do espaço convida a pessoa nova nas Configurações.',
  'help.article.sharing-a-trip.guests.heading': 'Convidados',
  'help.article.sharing-a-trip.guests.body':
    'Um convidado é alguém que viaja com você e não tem conta. É só um nome: não pode entrar no aplicativo e não recebe notificações.',
  'help.article.sharing-a-trip.guests.add':
    'Para adicionar um, um proprietário digita um nome em Viajando com você e escolhe Adicionar convidado. Dois convidados de uma viagem não podem ter o mesmo nome, e uma viagem aceita até 50 convidados.',
  'help.article.sharing-a-trip.guests.manage':
    'Um proprietário pode renomear ou remover um convidado. Se a pessoa depois entrar como membro, um proprietário pode mesclar o convidado com esse membro. Isso não pode ser desfeito.',
  'help.article.sharing-a-trip.visibility.heading': 'Quem pode ver uma viagem',
  'help.article.sharing-a-trip.visibility.private':
    'Uma viagem nova é privada: só os membros a veem.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Em Quem pode encontrar esta viagem, um proprietário pode ativar Visível para todo o espaço de trabalho. Assim todos no espaço podem abrir e ler a viagem, mas só proprietários e quem pode editar mudam o plano.',
  'help.article.sharing-a-trip.leaving.heading': 'Sair de uma viagem',
  'help.article.sharing-a-trip.leaving.body':
    'Qualquer membro pode sair: na tela Pessoas, escolha Sair desta viagem ao lado do seu nome e confirme.',
  'help.article.sharing-a-trip.leaving.private':
    'O que você adicionou continua na viagem. Você não consegue mais abrir uma viagem privada, a menos que seja adicionado de novo. Se a viagem for visível para o espaço de trabalho, você ainda pode lê-la.',
  'help.article.sharing-a-trip.leaving.costs':
    'Sair não apaga sua parte nos gastos: suas cotas são mantidas e o dinheiro ainda não acertado continua nos saldos.',
  'help.article.sharing-a-trip.leaving.owner.title': 'O último proprietário',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Uma viagem sempre mantém pelo menos um proprietário. Se você for o único, torne outra pessoa proprietária antes.',
  'help.article.getting-started.next.sharing.label': 'Compartilhar uma viagem',
  'help.article.getting-started.next.sharing.description':
    'Adicione pessoas, dê funções e escolha quem vê a viagem.',
  'help.article.your-account-and-security.title': 'Sua conta e a segurança',
  'help.article.your-account-and-security.summary':
    'Seu perfil, a aparência e as notificações, o acesso e seu espaço de trabalho.',
  'help.article.your-account-and-security.intro':
    '“Configurações”, no menu da conta, reúne as opções da sua conta e do seu espaço de trabalho.',
  'help.article.your-account-and-security.profile.heading': 'Seu perfil',
  'help.article.your-account-and-security.profile.body':
    '“Perfil” mostra seu nome, seu e-mail e sua função no espaço de trabalho. Nome e e-mail vêm da conta com que você entra.',
  'help.article.your-account-and-security.profile.regional':
    'Em “Datas, dinheiro e unidades” você pode escolher fuso horário, moeda, formato de data, primeiro dia da semana e unidade de distância. O que ficar no padrão acompanha o espaço de trabalho. Escolha “Salvar as mudanças” para manter suas escolhas.',
  'help.article.your-account-and-security.preferences.heading':
    'Idioma, aparência e notificações',
  'help.article.your-account-and-security.preferences.language':
    'Em “Idioma”, escolha o idioma em que você lê o produto. A escolha vale só para você, em todos os aparelhos em que entrar. “Seguir o espaço de trabalho” volta ao idioma do espaço de trabalho.',
  'help.article.your-account-and-security.preferences.appearance':
    'Em “Aparência” você pode:',
  'help.article.your-account-and-security.preferences.theme':
    'Escolher o tema “Claro”, “Escuro” ou “Sistema”. “Sistema” acompanha seu aparelho.',
  'help.article.your-account-and-security.preferences.layout':
    'Ativar “Layout amplo” para usar toda a largura do aplicativo. Fica salvo apenas neste navegador.',
  'help.article.your-account-and-security.preferences.motion':
    'Ativar “Reduzir o movimento” para suavizar as animações.',
  'help.article.your-account-and-security.preferences.map':
    'Escolher em “Estilo do mapa” o mapa do planejador e do atlas.',
  'help.article.your-account-and-security.preferences.codes':
    'Ativar “Ocultar os códigos de confirmação até eu pedir” para manter ocultos os códigos de confirmação de reservas e transportes até você clicar ou tocar em um.',
  'help.article.your-account-and-security.preferences.notifications':
    'Em “Notificações”, cada tipo de evento tem seus próprios botões, entre eles “No aplicativo” e “E-mail”. Eles valem só para você: desligar um muda o que você é avisado, não o que acontece.',
  'help.article.your-account-and-security.security.heading':
    'Acesso e segurança',
  'help.article.your-account-and-security.security.body':
    '“Segurança” mostra se seu e-mail está verificado e como você entra.',
  'help.article.your-account-and-security.security.password':
    'Para definir uma nova senha, escolha “Mudar a senha” e depois “Pedir um link novo”. Você recebe por e-mail um link que funciona uma única vez e expira em uma hora.',
  'help.article.your-account-and-security.security.two-factor':
    '“Verificação em duas etapas” pede um código de um app autenticador quando você entra com e-mail e senha. Escolha “Ligar”, confirme sua senha, adicione a chave de configuração ao app e digite o código exibido.',
  'help.article.your-account-and-security.security.passkeys':
    'Em “Gerenciar as chaves de acesso” você adiciona, renomeia e remove chaves de acesso, que permitem entrar com a digital, o rosto ou uma chave de segurança.',
  'help.article.your-account-and-security.security.backup.title':
    'Guarde seus códigos de backup',
  'help.article.your-account-and-security.security.backup.body':
    'Ao ativar a verificação em duas etapas, você recebe códigos de backup, exibidos somente nessa hora. Cada um funciona uma vez se você não puder usar o app autenticador.',
  'help.article.your-account-and-security.security.sessions':
    '“Sair” encerra a sessão neste navegador, e os outros aparelhos continuam conectados. Para encerrá-los, escolha “Sair dos outros dispositivos” quando a opção aparecer.',
  'help.article.your-account-and-security.workspace.heading':
    'Seu espaço de trabalho',
  'help.article.your-account-and-security.workspace.body':
    'Um espaço de trabalho tem suas próprias viagens, lugares e pessoas. Se você participa de mais de um, alterne entre eles no menu da conta.',
  'help.article.your-account-and-security.workspace.settings':
    '“Espaço de trabalho”, em “Configurações”, mostra os membros e suas funções, as vagas usadas e os convites pendentes. Em “Padrões comuns”, um proprietário ou administrador do espaço define a moeda, o idioma, o fuso horário, o formato de data, o primeiro dia da semana e a unidade de distância com que os membros começam.',
  'help.article.your-account-and-security.workspace.invite':
    'Para convidar alguém, um proprietário ou administrador abre “Administração” no menu da conta e depois “Membros”.',
  'help.article.your-account-and-security.workspace.leave':
    'Para sair, escolha “Sair do espaço de trabalho” ao lado do seu nome na lista de membros e confirme. Você perde o acesso ao espaço de trabalho. Sua conta permanece, assim como as viagens e os registros de despesas do espaço.',
  'help.article.your-account-and-security.workspace.owner.title':
    'O último proprietário',
  'help.article.your-account-and-security.workspace.owner.body':
    'Um espaço de trabalho sempre mantém pelo menos um proprietário. Se você for o único, não pode sair.',
  'help.article.getting-started.next.account.label': 'Sua conta e a segurança',
  'help.article.getting-started.next.account.description':
    'Ajuste idioma e tema, gerencie como você entra e veja seu espaço de trabalho.',
  'help.article.keyboard-shortcuts.title': 'Atalhos de teclado',
  'help.article.keyboard-shortcuts.summary':
    'As teclas que funcionam ao escrever em uma conversa, mover itens no planejador e usar o mapa e suas listas.',
  'help.article.keyboard-shortcuts.intro':
    'Estes são todos os atalhos de teclado do produto. Nenhum funciona em todo lugar: cada um vale só onde é descrito.',
  'help.article.keyboard-shortcuts.conv.heading': 'Escrever em uma conversa',
  'help.article.keyboard-shortcuts.conv.body':
    'Na caixa de mensagem de uma conversa, em um dispositivo com mouse ou trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Envia a mensagem.',
  'help.article.keyboard-shortcuts.conv.line': 'Adiciona uma nova linha.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Cancela enquanto você edita uma mensagem ou responde a uma.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Em uma tela sensível ao toque, Enter adiciona uma linha. Use o botão de enviar para enviar.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Mover itens no planejador',
  'help.article.keyboard-shortcuts.planner.body':
    'Cada parada, nota e transporte de um dia tem uma alça de reordenação. Com uma alça em foco:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Pega o item e, enquanto ele é segurado, solta-o no dia sobre o qual ele está. Enter faz o mesmo.',
  'help.article.keyboard-shortcuts.planner.move':
    'Move o item segurado para cima e para baixo no roteiro e entre os dias.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Devolve o item segurado ao lugar onde estava.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Quando nada é segurado, primeiro para de posicionar um alfinete no mapa e depois limpa a seleção.',
  'help.article.keyboard-shortcuts.map.heading': 'O mapa e suas listas',
  'help.article.keyboard-shortcuts.map.list':
    'No atlas, a lista de países é uma única parada para a tecla Tab. Com um país da lista em foco:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Sobe e desce pela lista, um país por vez.',
  'help.article.keyboard-shortcuts.map.page':
    'Sobe cinco países. Page Down desce cinco.',
  'help.article.keyboard-shortcuts.map.home':
    'Vai ao primeiro país. End vai ao último.',
  'help.article.keyboard-shortcuts.map.type':
    'Digitar o começo do nome de um país leva até ele.',
  'help.article.keyboard-shortcuts.map.bars':
    'O filtro de categorias acima de um mapa e os controles do mapa são barras de ferramentas. Com um botão de uma delas em foco:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Move entre os botões: ao longo do filtro, ou para cima e para baixo nos controles.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Vai ao primeiro botão. End vai ao último.',
  'help.article.getting-started.next.shortcuts.label': 'Atalhos de teclado',
  'help.article.getting-started.next.shortcuts.description':
    'Veja quais teclas escrevem, movem e percorrem por você.',
  'help.article.plans-and-billing.title': 'Planos e cobrança',
  'help.article.plans-and-billing.summary':
    'Veja o plano e os limites do seu espaço de trabalho, troque de plano e gerencie o pagamento.',
  'help.article.plans-and-billing.intro':
    'Um plano pertence a um espaço de trabalho, não a uma pessoa. Tudo isto fica na tela “Pagamento” das Configurações.',
  'help.article.plans-and-billing.read.heading': 'Ver seu plano e seus limites',
  'help.article.plans-and-billing.read.body':
    'O topo da tela mostra o plano atual e se ele renova ou termina. Abaixo, o uso mostra quanto de cada limite o espaço já usou: membros, viagens, armazenamento e lugares.',
  'help.article.plans-and-billing.read.live':
    'O uso é contado ao vivo e segue o plano em vigor agora. Um medidor avisa quando o limite acaba e quando o plano não tem limite.',
  'help.article.plans-and-billing.read.role.title':
    'Só proprietários e administradores podem alterar',
  'help.article.plans-and-billing.read.role.body':
    'Se você é membro do espaço de trabalho, pode ler a tela “Pagamento”, mas não alterá-la.',
  'help.article.plans-and-billing.change.heading': 'Trocar de plano',
  'help.article.plans-and-billing.change.interval.title':
    'Escolher mensal ou anual',
  'help.article.plans-and-billing.change.interval.detail':
    'Use o seletor “Período de cobrança” acima dos planos.',
  'help.article.plans-and-billing.change.members.title': 'Definir os membros',
  'help.article.plans-and-billing.change.members.detail':
    'Num plano cobrado por membro, escolha primeiro o número de membros. Ele não pode ser menor que as pessoas já no espaço.',
  'help.article.plans-and-billing.change.choose.title': 'Escolher o plano',
  'help.article.plans-and-billing.change.choose.detail':
    'Toque no botão do plano desejado. Conforme a mudança, você vai à Polar para pagar ou a mudança é aplicada e você volta aqui.',
  'help.article.plans-and-billing.change.confirm':
    'A tela então confirma o novo plano ou diz que a mudança está agendada e a data em que vale. Se ainda estiver aguardando, use “Atualizar”.',
  'help.article.plans-and-billing.change.code':
    'Tem um código promocional? Abra “Tem um código promocional?” acima dos planos e digite-o. Ele vale a partir da próxima renovação.',
  'help.article.plans-and-billing.pay.heading': 'Gerenciar o pagamento',
  'help.article.plans-and-billing.pay.body':
    '“Gerenciar cobrança” abre o portal de cobrança da Polar, nosso provedor de pagamentos. Cartão, endereço de cobrança e recibos são gerenciados lá, e o cancelamento também.',
  'help.article.plans-and-billing.pay.none':
    'Enquanto um espaço não escolher um plano pago, ele não tem perfil de cobrança e “Gerenciar cobrança” fica desativado. Escolher um plano pago cria um.',
  'help.article.plans-and-billing.pay.orders':
    '“Pedidos”, mais abaixo na tela, lista os pedidos do espaço, do mais recente ao mais antigo.',
  'help.article.plans-and-billing.pay.failed':
    'Se o último pagamento não foi concluído, o bloco do plano no topo avisa. Atualize seu cartão no portal.',
  'help.article.getting-started.next.billing.label': 'Planos e cobrança',
  'help.article.getting-started.next.billing.description':
    'Veja seu plano e seus limites, troque de plano e gerencie o pagamento.',
} satisfies TranslationOf<typeof En>

export default messages
