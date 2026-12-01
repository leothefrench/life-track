export type Language = 'fr' | 'en' | 'de' | 'es' | 'pt';

export const LANGUAGE_NAMES: Record<
  Language,
  { name: string; flag: string; label: string }
> = {
  fr: { name: 'Français', flag: '🇫🇷', label: 'FR' },
  en: { name: 'English', flag: '🇬🇧', label: 'EN' },
  de: { name: 'Deutsch', flag: '🇩🇪', label: 'DE' },
  es: { name: 'Español', flag: '🇪🇸', label: 'ES' },
  pt: { name: 'Português', flag: '🇵🇹', label: 'PT' },
};

export const translations = {
  fr: {
    // Header & Layout
    secure_space: 'Espace sécurisé',
    pro_badge: 'PRO',

    // Sidebar
    nav_dashboard: 'Tableau de bord',
    nav_analytics: 'Analyses',
    nav_pricing: 'Abonnement',
    nav_settings: 'Paramètres',
    nav_logout: 'Déconnexion',
    nav_support: 'Support',
    bank_sync: 'Synchro Banque',
    sync_active: 'Banque Connectée',
    sync_inactive: 'Connecter ma banque',
    plaid_tooltip: 'Liaison 100% sécurisée via Plaid (Lecture seule)',

    // Dashboard Page
    dashboard_title: 'Aperçu Financier',
    dashboard_subtitle:
      'Suivez vos dépenses et optimisez votre budget au quotidien',
    dashboard_header_title: 'Dashboard',
    dashboard_header_subtitle: 'Suivi de vos dépenses et abonnements.',
    add_expense: 'Ajouter une dépense',
    export_csv: 'Exporter en CSV',

    // Welcome State
    welcome_title: 'Bienvenue sur Life-Track',
    welcome_desc:
      "Votre tableau de bord est prêt. Commencez par ajouter vos premières dépenses pour que l'IA puisse analyser votre budget.",
    bank_sync_pro: 'Synchro bancaire (Pro)',

    // Stats Cards & Dashboard
    total_spent: 'Dépenses ce mois',
    monthly_budget: 'Budget mensuel',
    daily_avg: 'Moyenne quotidienne',
    projected_end: 'Projection fin de mois',
    vs_last_month: 'par rapport au mois dernier',
    remaining: 'restant',
    spent_30d: 'Dépenses (30J)',
    pro_analytics: 'Analyses Pro',
    visualize_expenses: 'Visualisez vos dépenses et abonnements en détail.',
    upgrade_premium_btn: 'Passer Premium',

    // Charts & Analytics & Insights
    spending_evolution: 'Évolution des dépenses',
    category_breakdown: 'Répartition par catégorie',
    recent_transactions: 'Dernières transactions',
    no_transactions: 'Aucune transaction enregistrée',
    compare_offers: 'Comparer les offres',
    check_error: "Vérifier l'erreur",
    learn_more: 'En savoir plus',
    activity_30d: 'Activité (30J)',
    breakdown_title: 'Répartition',
    by_category: 'Par catégorie de dépenses',

    // AI & Advice
    ai_advisor_title: 'Conseil Budgétaire IA',
    ai_advisor_badge: 'INTELLIGENCE ARTIFICIELLE',
    ai_advisor_placeholder: 'Analysez mes dépenses de ce mois-ci...',
    ai_assistant_title: 'Assistant IA',
    ready_status: 'Prêt',
    data_progress: 'Données',
    analyzing_transactions: 'Analyse de vos transactions en cours...',
    calculating_savings: 'Calcul des économies potentielles via Gemini Flash',
    analysis_complete: 'Analyse terminée !',
    analysis_complete_desc:
      "Vos nouveaux conseils d'économies sont disponibles juste en dessous.",
    info_label: 'Information',
    ai_ready_desc:
      "L'IA est prête à identifier vos économies sur vos contrats (énergie, assurances...).",
    add_more_expenses_desc:
      'Ajoutez encore quelques dépenses pour permettre une analyse précise.',
    calculating_btn: 'Calcul en cours...',
    activate_pro_coach: 'Activer le Coach Pro',
    launch_ai_audit: 'Lancer l’Audit IA',
    ai_disclaimer:
      'Recommandations générées par IA à titre purement indicatif. Ne constitue pas un conseil financier personnalisé.',

    // Actions & Buttons & Forms
    expense_btn: 'Dépense',
    add_expense_dialog_title: 'Ajouter une dépense',
    add_expense_dialog_desc:
      'Remplissez les détails ci-dessous. Cliquez sur enregistrer une fois terminé.',
    edit_expense: 'Modifier la dépense',
    new_expense: 'Nouvelle dépense',
    description: 'Description',
    amount: 'Montant (€)',
    category: 'Catégorie',
    choose_category: 'Choisir une catégorie',
    cat_housing: 'Logement',
    cat_energy: 'Énergie',
    cat_food: 'Alimentation',
    cat_transport: 'Transport',
    cat_subscriptions: 'Abonnements',
    cat_leisure: 'Loisirs',
    cat_health: 'Santé',
    cat_other: 'Autre',
    saving: 'Enregistrement...',
    edit: 'Modifier',
    delete: 'Supprimer',
    expense_deleted: 'Dépense supprimée',
    expense_added: 'Dépense ajoutée avec succès !',
    expense_updated: 'Dépense mise à jour avec succès !',
    history_title: 'Historique',
    no_data: 'Aucune donnée',
    exporting_btn: 'Calcul...',
    export_csv_btn: 'Exporter (CSV)',
    sync_btn: 'Synchroniser',
    syncing_btn: 'Synchronisation...',
    disconnect_btn: 'Déconnecter',
    disconnecting_btn: 'Déconnexion...',

    // Settings Page
    settings_title: 'Paramètres du compte',
    settings_subtitle: 'Gérez la sécurité et vos préférences',
    profile: 'Profil',
    profile_name: 'Nom',
    profile_email: 'Email',
    security_title: 'Sécurité du compte',
    security: 'Sécurité',
    two_factor_title: 'Double authentification (2FA)',
    two_factor_desc: 'Sécurisez votre compte avec un code envoyé par e-mail',
    two_factor_code_email: 'Code de sécurité envoyé par email.',
    enabled: 'Activé',
    disabled: 'Désactivé',
    two_factor_enabled_toast: '2FA activé',
    two_factor_disabled_toast: '2FA désactivé',
    two_factor_error_toast: 'Erreur lors de la modification',
    change_password_title: 'Changer le mot de passe',
    change_password_desc:
      'Mettez à jour votre mot de passe pour sécuriser votre compte',
    current_password: 'Mot de passe actuel',
    current_password_placeholder: '••••••••',
    new_password: 'Nouveau mot de passe',
    new_password_placeholder: 'Minimum 8 caractères',
    confirm_password: 'Confirmer le nouveau mot de passe',
    confirm_password_placeholder: '••••••••',
    change_password_btn: 'Mettre à jour le mot de passe',
    updating_password: 'Mise à jour...',
    password_changed_success: 'Mot de passe mis à jour avec succès !',
    password_mismatch: 'Les mots de passe ne correspondent pas',
    password_invalid_length:
      'Le mot de passe doit comporter au moins 8 caractères',
    current_password_incorrect: 'Le mot de passe actuel est incorrect',
    danger_zone_title: 'Zone de danger',
    danger_zone_desc: 'Actions irréversibles sur votre compte',
    delete_account_title: 'Supprimer mon compte',
    delete_account_desc:
      "Supprime définitivement votre compte et l'ensemble de vos données",
    delete_account_warning:
      'Cette action est irréversible. Toutes vos dépenses, vos audits IA et vos liaisons bancaires seront définitivement supprimés de nos serveurs.',
    delete_account_btn: 'Supprimer mon compte',
    delete_account_confirm_title: 'Êtes-vous absolument certain ?',
    delete_account_confirm_desc:
      'Veuillez taper "SUPPRIMER" ci-dessous pour confirmer la suppression définitive de votre compte.',
    delete_account_confirm_input_placeholder: 'Tapez SUPPRIMER pour confirmer',
    delete_account_confirm_keyword: 'SUPPRIMER',
    deleting_account: 'Suppression...',
    delete_account_success: 'Votre compte a été supprimé avec succès.',
    language_title: 'Langue & Devise',
    language_desc: "Choisissez votre langue et votre devise d'affichage",
    language_select_label: 'Sélectionner la langue',
    currency_select_label: 'Sélectionner la devise',
    contact_modal_title: 'Contacter le support',
    contact_email_placeholder: 'Votre adresse email',
    contact_subject_placeholder: 'Sujet de votre message',
    contact_message_placeholder: 'Comment pouvons-nous vous aider ?',
    contact_send_btn: 'Envoyer le message',
    contact_success_toast: 'Message envoyé !',
    contact_error_toast: "Échec de l'envoi.",

    // Pricing Page
    pricing_title: 'Passez au niveau supérieur',
    pricing_subtitle: 'Débloquez tout le potentiel de votre gestion financière',
    plan_free: 'Plan Gratuit',
    plan_pro: 'Plan Premium',
    price_pro: '9,99 €',
    per_month: '/ mois',
    subscribe_button: "S'abonner maintenant",
    current_plan: 'Votre plan actuel',
    pro_member: 'Membre Pro',
    subscription_active: 'Votre abonnement est actif',
    active_desc:
      'Vous profitez actuellement de toutes les fonctionnalités illimitées de Life-Track.',
    stripe_portal_desc:
      'Pour modifier votre mode de paiement, consulter vos factures ou gérer votre abonnement, accédez à votre espace sécurisé Stripe.',
    manage_subscription: 'Gérer mon abonnement',
    monthly: 'Mensuel',
    annual: 'Annuel',
    monthly_desc: 'La flexibilité totale, mois après mois.',
    annual_desc: 'Le meilleur choix pour transformer vos finances.',
    subscribe_monthly: "S'abonner au mois",
    subscribe_annual: "S'abonner à l'année",
    unlimited_ai: 'Analyses IA illimitées',
    detailed_charts: 'Graphiques détaillés',
    export_csv_pdf: 'Export CSV/PDF',
    priority_support: 'Support prioritaire',
    best_value: 'Meilleure offre',

    // Premium features list
    feature_bank_sync: 'Connexion bancaire automatique illimitée',
    feature_ai_advice: 'Conseiller IA financier personnalisé',
    feature_unlimited_export: 'Exports CSV et rapports détaillés illimités',
    feature_multi_currency: 'Gestion multi-devises et multi-comptes',
    feature_priority_support: 'Support client prioritaire 7j/7',

    // Landing Page
    landing_hero_title_1: 'Votre argent méritait',
    landing_hero_title_2: 'une meilleure vision',
    landing_hero_subtitle:
      "Life-Track utilise l'IA pour analyser vos habitudes et identifier chaque euro que vous pouvez économiser",
    landing_hero_cta: 'Commencer à économiser',
    landing_login_btn: 'Se connecter',
    landing_trust_title: 'Pourquoi nous faire confiance',
    landing_security_title: 'Sécurité Bancaire',
    landing_security_desc:
      'Vos identifiants ne transitent jamais par nos serveurs. Nous utilisons un cryptage de niveau militaire (AES-256) pour protéger vos données.',
    landing_privacy_title: 'Vie Privée',
    landing_privacy_desc:
      'Zéro revente de données. Votre vie financière est privée, et le restera.',
    landing_sovereignty_title: 'Souveraineté Européenne',
    landing_sovereignty_desc:
      "Toutes vos données sont stockées sur des serveurs sécurisés en Europe. Conformité RGPD totale pour une tranquillité d'esprit absolue.",
    landing_faq_title: 'Questions fréquentes',
    landing_faq_q_sync:
      'Comment fonctionne la synchronisation avec ma banque ?',
    landing_faq_a_sync:
      "Life-Track utilise Plaid, le standard mondial de sécurité utilisé par des millions d'utilisateurs. Votre connexion est en lecture seule : l'IA analyse vos transactions pour identifier des économies, mais il est techniquement impossible pour nous (ou pour l'IA) d'effectuer des virements, de modifier vos comptes ou d'accéder à vos identifiants.",
    landing_faq_q1:
      'Est-ce que Life-Track peut faire des virements depuis mon compte ?',
    landing_faq_a1:
      'Absolument pas. Nous utilisons Plaid, le standard mondial de sécurité bancaire. Votre connexion est en lecture seule : nous pouvons voir les transactions pour les analyser, mais il est techniquement impossible pour nous de déplacer votre argent.',
    landing_faq_q2: "L'IA a-t-elle accès à mon identité réelle ?",
    landing_faq_a2:
      "Non. Avant d'être analysées par Gemini, vos données sont anonymisées. L'IA voit des montants et des libellés (ex: Starbucks 5€), mais jamais votre nom, votre adresse ou votre numéro de compte.",
    landing_faq_q3: 'Puis-je annuler mon abonnement facilement ?',
    landing_faq_a3:
      "Oui, à tout moment et en un seul clic depuis votre Dashboard. Il n'y a aucun engagement de durée. Une fois annulé, vous gardez vos accès Premium jusqu'à la fin de la période payée.",
    landing_footer_rights: 'Tous droits réservés.',
    landing_footer_cgv: 'CGV',
    landing_footer_privacy: 'Confidentialité',
    landing_footer_legal: 'Mentions Légales',
    nav_cgv: 'CGV',
    nav_privacy: 'Confidentialité',
    nav_mentions_legales: 'Mentions Légales',

    // Authentication
    auth_login_title: 'Connexion',
    auth_login_desc: 'Accédez à votre espace Life-Track',
    auth_registered_success: 'Compte créé ! Connectez-vous maintenant.',
    auth_email_label: 'Email',
    auth_email_placeholder: 'nom@exemple.com',
    auth_password_label: 'Mot de passe',
    auth_password_min_label: 'Mot de passe (8 car. min)',
    auth_forgot_password: 'Oublié ?',
    auth_hide_password: 'Masquer le mot de passe',
    auth_show_password: 'Afficher le mot de passe',
    auth_login_btn: 'Se connecter',
    auth_processing: 'Traitement...',
    auth_verify_code_btn: 'Vérifier le code',
    auth_new_to_app: 'Nouveau sur Life-Track ?',
    auth_create_account: 'Créer un compte',
    auth_back_home: "Retourner à l'accueil",
    auth_2fa_verification_title: 'Vérification',
    auth_2fa_verification_desc: 'Entrez le code reçu par email.',
    auth_security_code: 'Code de sécurité',
    auth_verifying_code: 'Vérification en cours...',
    auth_code_sent_toast: 'Un code de sécurité a été envoyé par email.',
    auth_register_title: 'Créer un compte',
    auth_register_desc: 'Entrez vos informations pour rejoindre Life-Track',
    auth_name_label: 'Nom complet',
    auth_name_placeholder: 'Jean Dupont',
    auth_register_btn: "S'inscrire",
    auth_creating_account: 'Création en cours...',
    auth_already_have_account: 'Déjà un compte ?',
    auth_reset_title: 'Mot de passe oublié ?',
    auth_reset_desc:
      'Entrez votre email pour recevoir un lien de réinitialisation.',
    auth_send_link_btn: 'Envoyer le lien',
    auth_sending: 'Envoi...',
    auth_back_to_login: 'Retour à la connexion',
    auth_new_password_title: 'Nouveau mot de passe',
    auth_new_password_desc: 'Choisissez votre nouveau mot de passe sécurisé.',
    auth_save_password_btn: 'Enregistrer le mot de passe',
    auth_updating: 'Mise à jour...',

    // Terms waiver & CGV
    pricing_terms_agreement:
      "J'accepte les CGV et je demande l'exécution immédiate du service numérique. Conformément à l'article L.221-28 13° du Code de la consommation, je renonce expressément à mon droit de rétractation de 14 jours pour accéder sans délai aux fonctionnalités Premium.",
    cgv_title: 'Conditions Générales de Vente (CGV)',
    cgv_back: 'Retour',
    cgv_legal_precedence_badge: 'Information Juridique',
    cgv_legal_precedence_text:
      'Les présentes Conditions Générales de Vente sont régies par le droit français. La version en langue française constitue la version contractuelle officielle et prévaut sur toute traduction en cas de divergence ou de litige.',
    cgv_section1_title: '1. Objet',
    cgv_section1_desc:
      "Les présentes CGV régissent la souscription aux abonnements « Premium » de l'application Life-Track, éditée par DA SILVA COSTA Léandro José EI.",
    cgv_section2_title: '2. Services et Fonctionnalités',
    cgv_section2_desc:
      "L'abonnement Premium confère l'accès aux analyses budgétaires par Intelligence Artificielle (Gemini), à la synchronisation bancaire automatique sécurisée (Plaid), aux graphiques détaillés, aux exports comptables illimités et au support prioritaire.",
    cgv_section3_title: '3. Tarifs et Paiement',
    cgv_section3_desc:
      'Le tarif est de 9,99 € TTC par mois (sans engagement) ou 99,00 € TTC par an. Le traitement des paiements et prélèvements récurrents est sécurisé et certifié PCI-DSS via notre prestataire bancaire Stripe.',
    cgv_section4_title: '4. Droit de rétractation et Renonciation expresse',
    cgv_section4_desc:
      "Conformément à l'article L.221-28 13° du Code de la consommation (et à la directive européenne 2011/83/UE relative aux contenus et services numériques sans support matériel), le client demande expressément l'exécution immédiate du service dès validation du paiement et renonce expressément à son droit de rétractation de 14 jours afin d'accéder instantanément à l'ensemble des outils et de l'IA.",
    cgv_section5_title: '5. Responsabilité et Avertissement IA',
    cgv_section5_desc:
      "Life-Track fournit des analyses et synthèses prédictives basées sur une Intelligence Artificielle. Ces données sont délivrées à titre purement indicatif et consultatif. Elles ne constituent en aucun cas un conseil en investissement, un conseil fiscal, juridique ou une expertise comptable. L'utilisateur demeure l'unique responsable de ses choix et arbitrages financiers.",
    cgv_section5_sub:
      "L'éditeur décline toute responsabilité pour tout préjudice direct ou indirect résultant de l'interprétation des analyses fournies par l'IA.",
    cgv_section6_title: '6. Données personnelles et Confidentialité (RGPD)',
    cgv_section6_desc:
      "Vos données financières sont traitées dans le strict respect du Règlement Général sur la Protection des Données (RGPD). Elles sont chiffrées (AES-256) et ne font l'objet d'aucune cession commerciale. Vous bénéficiez d'un droit permanent d'accès, de rectification et d'effacement complet via votre espace utilisateur.",
    cgv_section7_title: '7. Droit applicable et Juridiction compétente',
    cgv_section7_desc:
      'Les présentes CGV sont soumises exclusivement au droit français. À défaut de résolution amiable préalable, tout litige relatif à leur validité, leur interprétation ou leur exécution sera porté devant les tribunaux français compétents.',

    // Mentions Légales
    legal_title: 'Mentions Légales',
    legal_back: 'Retour',
    legal_precedence_badge: 'Information Juridique',
    legal_precedence_text:
      'Le présent service est édité en France et soumis à la législation française. La version française des mentions légales fait foi.',
    legal_section1_title: "1. Éditeur de l'application",
    legal_section1_name: 'Dénomination / Éditeur',
    legal_section1_name_val: 'DA SILVA COSTA Léandro José EI',
    legal_section1_address: 'Adresse du siège',
    legal_section1_address_val: '3 B Rue de Bailly - 76190 Yvetot, France',
    legal_section1_siret: 'Numéro SIRET / RCS',
    legal_section1_siret_val: "En cours d'immatriculation / [EN ATTENTE]",
    legal_section1_email: 'Contact électronique',
    legal_section1_email_val: 'leandro.dasilva@bbox.fr',
    legal_section1_dir: 'Directeur de la publication',
    legal_section1_dir_val: 'DA SILVA COSTA Léandro José',
    legal_section2_title: "2. Hébergement de l'application",
    legal_section2_host: 'Hébergeur principal',
    legal_section2_host_val: 'Vercel Inc.',
    legal_section2_host_address: "Adresse de l'hébergeur",
    legal_section2_host_address_val:
      '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
    legal_section2_host_site: "Site web de l'hébergeur",
    legal_section3_title: '3. Propriété intellectuelle',
    legal_section3_desc:
      "La marque Life-Track, les logos, la charte graphique, les algorithmes et l'ensemble des contenus textuels et visuels de l'application sont protégés au titre du droit d'auteur et de la propriété intellectuelle. Toute reproduction ou utilisation non autorisée est strictement interdite.",
    legal_section4_title: '4. Droit applicable et Litiges',
    legal_section4_desc:
      'Les présentes mentions légales sont régies par le droit français. Tout litige relatif à leur interprétation ou exécution sera soumis aux tribunaux français compétents.',

    // Politique de Confidentialité
    privacy_title: 'Politique de Confidentialité & RGPD',
    privacy_back: 'Retour',
    privacy_legal_precedence_badge: 'Information Juridique',
    privacy_legal_precedence_text:
      'La présente politique de protection des données est conforme au Règlement Général sur la Protection des Données (RGPD) et à la loi française "Informatique et Libertés". La version française fait foi.',
    privacy_sec1_title: '1. Responsable du Traitement',
    privacy_sec1_desc:
      'La protection de votre vie privée est une priorité absolue. Vos données personnelles sont traitées conformément au Règlement Général sur la Protection des Données (RGPD - Règlement UE 2016/679).',
    privacy_sec1_resp_label: 'Responsable',
    privacy_sec1_resp_val: 'DA SILVA COSTA Léandro José EI',
    privacy_sec1_contact_label: 'Délégué / Contact Données',
    privacy_sec2_title: '2. Données collectées et Anonymisation',
    privacy_sec2_desc:
      'Nous appliquons le principe de minimisation des données (Art. 5 RGPD) : seules les données strictement nécessaires au fonctionnement de votre gestion budgétaire sont traitées.',
    privacy_sec2_item1_title: 'Identité & Connexion',
    privacy_sec2_item1_desc:
      'Adresse email et mot de passe sécurisé (haché par algorithme cryptographique). Vos identifiants ne sont jamais transmis à des tiers.',
    privacy_sec2_item2_title: 'Dépenses & Budgets',
    privacy_sec2_item2_desc:
      'Montants, catégories, dates et libellés saisis ou importés. Ces données sont stockées de façon isolée et sécurisée.',
    privacy_sec2_item3_title: 'Analyse IA (Gemini Flash)',
    privacy_sec2_item3_desc:
      "Les calculs d'optimisation budgétaire sont réalisés sur des flux strictement anonymisés (sans vos identifiants réels). L'IA ne conserve aucune trace d'apprentissage.",
    privacy_sec2_item4_title: 'Synchronisation Bancaire (Plaid)',
    privacy_sec2_item4_desc:
      'Vos accès bancaires ne transitent jamais par nos serveurs. Plaid opère en lecture seule sécurisée (normes bancaires européennes DSP2).',
    privacy_sec3_title: '3. Sécurité et Sous-traitants certifiés',
    privacy_sec3_desc:
      'Toutes les communications sont chiffrées de bout en bout (TLS/SSL, AES-256). Nous ne vendons et ne céderons JAMAIS vos données financières à des tiers à des fins publicitaires.',
    privacy_sec3_sub1_title: 'Vercel Inc.',
    privacy_sec3_sub1_desc:
      "Hébergement sécurisé de l'application et de l'infrastructure.",
    privacy_sec3_sub2_title: 'Stripe Inc.',
    privacy_sec3_sub2_desc:
      'Traitement certifié PCI-DSS des paiements et abonnements.',
    privacy_sec3_sub3_title: 'Plaid Inc.',
    privacy_sec3_sub3_desc:
      'Agrégation bancaire sécurisée et chiffrée de niveau bancaire.',
    privacy_sec4_title: "4. Conservation des Données et Droit à l'Oubli",
    privacy_sec4_desc:
      "Vos données sont conservées tant que votre compte utilisateur reste actif. Conformément au droit à l'effacement (Art. 17 RGPD), vous pouvez à tout instant supprimer définitivement l'intégralité de vos données directement depuis l'onglet « Paramètres » de l'application.",
    privacy_sec5_title: '5. Vos Droits et Réclamations (CNIL)',
    privacy_sec5_desc:
      "Conformément aux articles 15 à 22 du RGPD, vous disposez d'un droit d'accès, de rectification, de portabilité et de suppression de vos données personnelles.",
    privacy_sec5_exercise_label: 'Pour exercer vos droits',
    privacy_sec5_exercise_val:
      'Écrivez à leandro.dasilva@bbox.fr (réponse garantie sous 30 jours max).',
    privacy_sec5_cnil_info:
      "En cas de contestation non résolue, vous avez le droit d'introduire une réclamation auprès de la Commission Nationale de l'Informatique et des Libertés (CNIL - www.cnil.fr).",

    // Cookies & RGPD Consent Banner
    cookies_banner_badge: 'Respect de votre vie privée',
    cookies_banner_title: 'Gestion des cookies et traceurs',
    cookies_banner_desc:
      "Nous utilisons des cookies essentiels pour assurer la sécurité et le fonctionnement optimal de Life-Track. Avec votre accord, nous utilisons également des cookies de mesure d'audience anonymes pour améliorer nos services.",
    cookies_accept_all: 'Tout accepter',
    cookies_reject_all: 'Continuer sans accepter',
    cookies_customize: 'Personnaliser',
    cookies_modal_title: 'Préférences des cookies',
    cookies_modal_subtitle:
      'Personnalisez vos choix de traceurs. Vos préférences sont conservées et modifiables à tout moment.',
    cookies_essential_title: 'Cookies essentiels & Sécurité',
    cookies_essential_badge: 'Toujours actif',
    cookies_essential_desc:
      'Indispensables pour la connexion sécurisée, la protection anti-CSRF et la mémorisation de votre langue et devise.',
    cookies_analytics_title: "Mesure d'audience & Performance",
    cookies_analytics_desc:
      "Statistiques anonymisées pour mesurer l'utilisation et optimiser la réactivité de Life-Track.",
    cookies_preferences_title: 'Personnalisation & Confort',
    cookies_preferences_desc:
      "Mémorisation des filtres et paramètres avancés d'affichage du tableau de bord.",
    cookies_save_selection: 'Enregistrer mes choix',
    cookies_policy_link: 'Consulter notre Politique de Confidentialité',
    cookies_footer_btn: 'Cookies',

    // Common
    cancel: 'Annuler',
    save: 'Enregistrer',
    loading: 'Chargement...',
    success: 'Succès',
    error: 'Une erreur est survenue',

    // Analytics Pro
    burn_rate_title: 'Rythme de dépenses',
    daily_average: 'Moyenne quotidienne',
    projected_month_end: 'Projection fin de mois',
    budget_limit: 'Plafond budgétaire',
    projected_savings: 'Épargne estimée',
    days_remaining: '{days} jours restants',
    monthly_trend_title: 'Tendance mensuelle comparative',
    current_month: 'Mois en cours',
    previous_month: 'Mois précédent',
    budget_rule_title: 'Règle budgétaire 50 / 30 / 20',
    budget_needs: 'Besoins fixes (50%)',
    budget_wants: 'Envies & Loisirs (30%)',
    budget_savings: 'Épargne & Avenir (20%)',
    target_label: 'Cible',

    // Dépenses récurrentes & suppression
    recurring: 'Récurrent',
    recurring_expense_label:
      'Dépense récurrente mensuelle (Loyer, Abonnement, etc.)',
    delete_expense_title: 'Supprimer « {title} » ?',
    delete_expense_desc:
      'Cette action est irréversible et supprimera la dépense de votre historique.',
    delete_recurring_desc:
      "Attention : cette dépense est marquée comme récurrente mensuelle. Sa suppression l'enlèvera de votre historique et arrêtera sa reconduction automatique.",
    confirm_delete: 'Confirmer la suppression',
    deleting: 'Suppression...',

    period_current_month: 'Ce mois-ci',
    period_last_30_days: '30 derniers jours',
    period_last_month: 'Mois précédent',

    paywall_badge: 'Fonctionnalité Premium',
    paywall_title: 'Débloquez vos Analyses Avancées',
    paywall_desc:
      'Prenez le contrôle total de vos finances avec des outils de prévision avancés.',
    paywall_feature_burn_rate:
      'Courbes comparatives et suivi de votre vitesse de dépense',
    paywall_feature_split:
      'Répartition 50/30/20 pour équilibrer besoins, envies et épargne',
    paywall_feature_forecast:
      'Prévisions de fin de mois pour anticiper et éviter les découverts',
    paywall_back_dashboard: 'Retour au tableau de bord',
    paywall_cta: 'Passer à Life-Track Pro',
    close: 'Fermer',

    bank_sync_manual_warning: 'Banque connectée : vos paiements par carte sont importés automatiquement. Ne saisissez ici que vos espèces ou un autre compte.',
  },

  en: {
    // Header & Layout
    secure_space: 'Secure space',
    pro_badge: 'PRO',

    // Sidebar
    nav_dashboard: 'Dashboard',
    nav_analytics: 'Analytics',
    nav_pricing: 'Subscription',
    nav_settings: 'Settings',
    nav_logout: 'Sign out',
    nav_support: 'Support',
    bank_sync: 'Bank Sync',
    sync_active: 'Bank Connected',
    sync_inactive: 'Connect Bank',
    plaid_tooltip: '100% secure connection via Plaid (Read only)',

    // Dashboard Page
    dashboard_title: 'Financial Overview',
    dashboard_subtitle: 'Track your expenses and optimize your daily budget',
    dashboard_header_title: 'Dashboard',
    dashboard_header_subtitle: 'Track your expenses and subscriptions.',
    add_expense: 'Add Expense',
    export_csv: 'Export CSV',

    // Welcome State
    welcome_title: 'Welcome to Life-Track',
    welcome_desc:
      'Your dashboard is ready. Start by adding your first expenses so AI can analyze your budget.',
    bank_sync_pro: 'Bank sync (Pro)',

    // Stats Cards & Dashboard
    total_spent: 'Spent this month',
    monthly_budget: 'Monthly budget',
    daily_avg: 'Daily average',
    projected_end: 'Month-end forecast',
    vs_last_month: 'compared to last month',
    remaining: 'remaining',
    spent_30d: 'Expenses (30D)',
    pro_analytics: 'Pro Analytics',
    visualize_expenses: 'Visualize your expenses and subscriptions in detail.',
    upgrade_premium_btn: 'Upgrade to Premium',

    // Charts & Analytics & Insights
    spending_evolution: 'Spending trend',
    category_breakdown: 'Category breakdown',
    recent_transactions: 'Recent transactions',
    no_transactions: 'No transactions recorded',
    compare_offers: 'Compare offers',
    check_error: 'Check error',
    learn_more: 'Learn more',
    activity_30d: 'Activity (30D)',
    breakdown_title: 'Breakdown',
    by_category: 'By expense category',

    // AI & Advice
    ai_advisor_title: 'AI Financial Advisor',
    ai_advisor_badge: 'ARTIFICIAL INTELLIGENCE',
    ai_advisor_placeholder: 'Analyze my spending for this month...',
    ai_assistant_title: 'AI Assistant',
    ready_status: 'Ready',
    data_progress: 'Data',
    analyzing_transactions: 'Analyzing your transactions...',
    calculating_savings: 'Calculating potential savings via Gemini Flash',
    analysis_complete: 'Analysis complete!',
    analysis_complete_desc: 'Your new savings advice is available right below.',
    info_label: 'Information',
    ai_ready_desc:
      'AI is ready to identify savings on your contracts (energy, insurance...).',
    add_more_expenses_desc: 'Add a few more expenses for an accurate analysis.',
    calculating_btn: 'Calculating...',
    activate_pro_coach: 'Activate Pro Coach',
    launch_ai_audit: 'Launch AI Audit',
    ai_disclaimer:
      'AI-generated recommendations for informational purposes only. Does not constitute personalized financial advice.',

    // Actions & Buttons & Forms
    expense_btn: 'Expense',
    add_expense_dialog_title: 'Add an Expense',
    add_expense_dialog_desc:
      'Fill in the details below. Click save when finished.',
    edit_expense: 'Edit expense',
    new_expense: 'New expense',
    description: 'Description',
    amount: 'Amount (€)',
    category: 'Category',
    choose_category: 'Choose a category',
    cat_housing: 'Housing',
    cat_energy: 'Energy',
    cat_food: 'Food',
    cat_transport: 'Transport',
    cat_subscriptions: 'Subscriptions',
    cat_leisure: 'Leisure',
    cat_health: 'Health',
    cat_other: 'Other',
    saving: 'Saving...',
    edit: 'Edit',
    delete: 'Delete',
    expense_deleted: 'Expense deleted',
    expense_added: 'Expense added successfully!',
    expense_updated: 'Expense updated successfully!',
    history_title: 'History',
    no_data: 'No data',
    exporting_btn: 'Calculating...',
    export_csv_btn: 'Export (CSV)',
    sync_btn: 'Sync',
    syncing_btn: 'Syncing...',
    disconnect_btn: 'Disconnect',
    disconnecting_btn: 'Disconnecting...',

    // Settings Page
    settings_title: 'Account Settings',
    settings_subtitle: 'Manage your security and preferences',
    profile: 'Profile',
    profile_name: 'Name',
    profile_email: 'Email',
    security_title: 'Account Security',
    security: 'Security',
    two_factor_title: 'Two-Factor Authentication (2FA)',
    two_factor_desc:
      'Protect your account with a verification code sent via email',
    two_factor_code_email: 'Security code sent via email.',
    enabled: 'Enabled',
    disabled: 'Disabled',
    two_factor_enabled_toast: '2FA enabled',
    two_factor_disabled_toast: '2FA disabled',
    two_factor_error_toast: 'Error updating setting',
    change_password_title: 'Change Password',
    change_password_desc: 'Update your password to keep your account secure',
    current_password: 'Current password',
    current_password_placeholder: '••••••••',
    new_password: 'New password',
    new_password_placeholder: 'Minimum 8 characters',
    confirm_password: 'Confirm new password',
    confirm_password_placeholder: '••••••••',
    change_password_btn: 'Update Password',
    updating_password: 'Updating...',
    password_changed_success: 'Password updated successfully!',
    password_mismatch: 'Passwords do not match',
    password_invalid_length: 'Password must be at least 8 characters long',
    current_password_incorrect: 'Current password is incorrect',
    danger_zone_title: 'Danger Zone',
    danger_zone_desc: 'Irreversible actions for your account',
    delete_account_title: 'Delete Account',
    delete_account_desc:
      'Permanently delete your account and all associated data',
    delete_account_warning:
      'This action cannot be undone. All your expenses, AI audits, and bank connections will be permanently wiped.',
    delete_account_btn: 'Delete My Account',
    delete_account_confirm_title: 'Are you absolutely sure?',
    delete_account_confirm_desc:
      'Please type "DELETE" below to confirm the permanent deletion of your account.',
    delete_account_confirm_input_placeholder: 'Type DELETE to confirm',
    delete_account_confirm_keyword: 'DELETE',
    deleting_account: 'Deleting...',
    delete_account_success: 'Your account has been deleted.',
    language_title: 'Language & Currency',
    language_desc: 'Select your preferred display language and currency',
    language_select_label: 'Select language',
    currency_select_label: 'Select currency',
    contact_modal_title: 'Contact Support',
    contact_email_placeholder: 'Your email address',
    contact_subject_placeholder: 'Subject of your message',
    contact_message_placeholder: 'How can we help you?',
    contact_send_btn: 'Send message',
    contact_success_toast: 'Message sent!',
    contact_error_toast: 'Failed to send message.',

    // Pricing Page
    pricing_title: 'Upgrade your experience',
    pricing_subtitle: 'Unlock the full potential of your financial management',
    plan_free: 'Free Plan',
    plan_pro: 'Premium Plan',
    price_pro: '€9.99',
    per_month: '/ month',
    subscribe_button: 'Subscribe Now',
    current_plan: 'Your current plan',
    pro_member: 'Pro Member',
    subscription_active: 'Your subscription is active',
    active_desc: 'You currently enjoy all unlimited features of Life-Track.',
    stripe_portal_desc:
      'To update your payment method, view invoices, or manage your subscription, access your secure Stripe area.',
    manage_subscription: 'Manage my subscription',
    monthly: 'Monthly',
    annual: 'Annual',
    monthly_desc: 'Total flexibility, month after month.',
    annual_desc: 'The best choice to transform your finances.',
    subscribe_monthly: 'Subscribe monthly',
    subscribe_annual: 'Subscribe yearly',
    unlimited_ai: 'Unlimited AI insights',
    detailed_charts: 'Detailed analytics charts',
    export_csv_pdf: 'CSV/PDF exports',
    priority_support: 'Priority support',
    best_value: 'Best value',

    // Premium features list
    feature_bank_sync: 'Unlimited automatic bank synchronization',
    feature_ai_advice: 'Personalized AI financial advisor',
    feature_unlimited_export: 'Unlimited CSV exports & detailed analytics',
    feature_multi_currency: 'Multi-currency and multi-account support',
    feature_priority_support: '24/7 Priority customer support',

    // Landing Page
    landing_hero_title_1: 'Your money deserved',
    landing_hero_title_2: 'a better vision',
    landing_hero_subtitle:
      'Life-Track uses AI to analyze your habits and identify every dollar you can save',
    landing_hero_cta: 'Start saving now',
    landing_login_btn: 'Log in',
    landing_trust_title: 'Why trust us',
    landing_security_title: 'Banking Security',
    landing_security_desc:
      'Your credentials never pass through our servers. We use military-grade encryption (AES-256) to protect your data.',
    landing_privacy_title: 'Privacy',
    landing_privacy_desc:
      'Zero data resale. Your financial life is private, and will stay that way.',
    landing_sovereignty_title: 'European Sovereignty',
    landing_sovereignty_desc:
      'All your data is stored on secure servers in Europe. Full GDPR compliance for absolute peace of mind.',
    landing_faq_title: 'Frequently Asked Questions',
    landing_faq_q_sync: 'How does bank synchronization work?',
    landing_faq_a_sync:
      'Life-Track uses Plaid, the global security standard used by millions of users. Your connection is read-only: AI analyzes your transactions to identify savings, but it is technically impossible for us (or the AI) to make transfers, modify your accounts, or access your credentials.',
    landing_faq_q1: 'Can Life-Track make transfers from my account?',
    landing_faq_a1:
      'Absolutely not. We use Plaid, the global banking security standard. Your connection is read-only: we can see transactions to analyze them, but it is technically impossible for us to move your money.',
    landing_faq_q2: 'Does AI have access to my real identity?',
    landing_faq_a2:
      'No. Before being analyzed by Gemini, your data is anonymized. The AI sees amounts and descriptions (e.g. Starbucks $5), but never your name, address, or account number.',
    landing_faq_q3: 'Can I cancel my subscription easily?',
    landing_faq_a3:
      'Yes, anytime with a single click from your Dashboard. There is no long-term commitment. Once canceled, you keep your Premium access until the end of the billing cycle.',
    landing_footer_rights: 'All rights reserved.',
    landing_footer_cgv: 'Terms (CGV)',
    landing_footer_privacy: 'Privacy Policy',
    landing_footer_legal: 'Legal Notice',
    nav_cgv: 'Terms (CGV)',
    nav_privacy: 'Privacy Policy',
    nav_mentions_legales: 'Legal Notice',

    // Authentication
    auth_login_title: 'Sign In',
    auth_login_desc: 'Access your Life-Track space',
    auth_registered_success: 'Account created! Please sign in now.',
    auth_email_label: 'Email',
    auth_email_placeholder: 'name@example.com',
    auth_password_label: 'Password',
    auth_password_min_label: 'Password (8+ chars)',
    auth_forgot_password: 'Forgot?',
    auth_hide_password: 'Hide password',
    auth_show_password: 'Show password',
    auth_login_btn: 'Sign In',
    auth_processing: 'Processing...',
    auth_verify_code_btn: 'Verify code',
    auth_new_to_app: 'New to Life-Track?',
    auth_create_account: 'Create an account',
    auth_back_home: 'Back to home',
    auth_2fa_verification_title: 'Verification',
    auth_2fa_verification_desc: 'Enter the code received by email.',
    auth_security_code: 'Security code',
    auth_verifying_code: 'Verifying...',
    auth_code_sent_toast: 'A security code has been sent by email.',
    auth_register_title: 'Create an Account',
    auth_register_desc: 'Enter your information to join Life-Track',
    auth_name_label: 'Full name',
    auth_name_placeholder: 'John Doe',
    auth_register_btn: 'Sign Up',
    auth_creating_account: 'Creating account...',
    auth_already_have_account: 'Already have an account?',
    auth_reset_title: 'Forgot Password?',
    auth_reset_desc: 'Enter your email to receive a reset link.',
    auth_send_link_btn: 'Send reset link',
    auth_sending: 'Sending...',
    auth_back_to_login: 'Back to sign in',
    auth_new_password_title: 'New Password',
    auth_new_password_desc: 'Choose your new secure password.',
    auth_save_password_btn: 'Save Password',
    auth_updating: 'Updating...',

    // Terms waiver & CGV
    pricing_terms_agreement:
      'I accept the Terms of Service and request immediate access to the digital service. In accordance with consumer regulations (Directive 2011/83/EU), I expressly waive my 14-day right of withdrawal in order to instantly access Premium features.',
    cgv_title: 'Terms and Conditions (CGV)',
    cgv_back: 'Back',
    cgv_legal_precedence_badge: 'Legal Notice',
    cgv_legal_precedence_text:
      'These General Terms and Conditions are governed by French law. The French language version constitutes the official contractual version and shall prevail over any translation in case of discrepancy or dispute.',
    cgv_section1_title: '1. Purpose',
    cgv_section1_desc:
      'These Terms govern the subscription to "Premium" plans of the Life-Track application, published by DA SILVA COSTA Léandro José EI.',
    cgv_section2_title: '2. Services and Features',
    cgv_section2_desc:
      'The Premium subscription provides access to AI financial analysis (Gemini), secure automated bank synchronization (Plaid), advanced financial charts, unlimited CSV/PDF exports, and priority customer support.',
    cgv_section3_title: '3. Pricing and Payment',
    cgv_section3_desc:
      'Pricing is €9.99 incl. VAT per month (no commitment) or €99.00 incl. VAT per year. Payment processing and recurring billing are secured and PCI-DSS certified via our payment partner Stripe.',
    cgv_section4_title: '4. Right of Withdrawal and Express Waiver',
    cgv_section4_desc:
      'In accordance with Article L.221-28 13° of the French Consumer Code and EU Directive 2011/83/EU on digital content/services supplied without a physical medium, the customer expressly requests the immediate performance of the service upon payment and expressly waives their 14-day right of withdrawal in order to gain immediate access to all tools and AI capabilities.',
    cgv_section5_title: '5. AI Liability and Disclaimer',
    cgv_section5_desc:
      'Life-Track provides automated insights generated by Artificial Intelligence. This information is provided for informational and guidance purposes only and does not constitute certified financial, tax, legal, or accounting advice. The user remains solely responsible for their financial decisions.',
    cgv_section5_sub:
      'The publisher shall not be held liable for any direct or indirect financial losses resulting from the interpretation of AI-generated insights.',
    cgv_section6_title: '6. Personal Data and Privacy (GDPR)',
    cgv_section6_desc:
      'Your data is processed in strict compliance with the GDPR. Data is encrypted (AES-256) and never resold. You have full rights to access, rectify, and delete your data at any time from your user account.',
    cgv_section7_title: '7. Applicable Law and Competent Jurisdiction',
    cgv_section7_desc:
      'These Terms are exclusively governed by French law. In the absence of an amicable settlement, any dispute relating to their validity, interpretation, or performance shall be submitted to the competent French courts.',

    // Legal Notices
    legal_title: 'Legal Notice',
    legal_back: 'Back',
    legal_precedence_badge: 'Legal Information',
    legal_precedence_text:
      'This service is operated from France and governed by French law. The French version of this legal notice prevails.',
    legal_section1_title: '1. App Publisher',
    legal_section1_name: 'Name / Company',
    legal_section1_name_val: 'DA SILVA COSTA Léandro José EI',
    legal_section1_address: 'Registered Address',
    legal_section1_address_val: '3 B Rue de Bailly - 76190 Yvetot, France',
    legal_section1_siret: 'Registration / SIRET',
    legal_section1_siret_val: 'Registration in progress / [PENDING]',
    legal_section1_email: 'Email Contact',
    legal_section1_email_val: 'leandro.dasilva@bbox.fr',
    legal_section1_dir: 'Publication Director',
    legal_section1_dir_val: 'DA SILVA COSTA Léandro José',
    legal_section2_title: '2. Hosting Provider',
    legal_section2_host: 'Primary Host',
    legal_section2_host_val: 'Vercel Inc.',
    legal_section2_host_address: 'Host Address',
    legal_section2_host_address_val:
      '440 N Barranca Ave #4133, Covina, CA 91723, United States',
    legal_section2_host_site: 'Host Website',
    legal_section3_title: '3. Intellectual Property',
    legal_section3_desc:
      'The Life-Track trademark, logo, design system, algorithms, and all textual and visual contents of the app are protected by copyright and intellectual property laws. Any unauthorized reproduction or use is strictly prohibited.',
    legal_section4_title: '4. Applicable Law & Jurisdiction',
    legal_section4_desc:
      'This legal notice is governed by French law. Any dispute relating to its interpretation or execution will be subject to the competent French courts.',

    // Privacy Policy
    privacy_title: 'Privacy Policy & GDPR',
    privacy_back: 'Back',
    privacy_legal_precedence_badge: 'Legal Information',
    privacy_legal_precedence_text:
      'This data protection policy complies with the General Data Protection Regulation (GDPR) and French Data Protection legislation. The French version prevails in case of dispute.',
    privacy_sec1_title: '1. Data Controller',
    privacy_sec1_desc:
      'Protecting your privacy is an absolute priority. Your personal data is processed in full compliance with the General Data Protection Regulation (GDPR - EU Regulation 2016/679).',
    privacy_sec1_resp_label: 'Controller',
    privacy_sec1_resp_val: 'DA SILVA COSTA Léandro José EI',
    privacy_sec1_contact_label: 'Privacy Contact',
    privacy_sec2_title: '2. Collected Data and Anonymization',
    privacy_sec2_desc:
      'We strictly apply the data minimization principle (Art. 5 GDPR): only data strictly necessary for your budget management is processed.',
    privacy_sec2_item1_title: 'Identity & Login',
    privacy_sec2_item1_desc:
      'Email address and securely hashed password. Your credentials are never shared with any third party.',
    privacy_sec2_item2_title: 'Expenses & Budgets',
    privacy_sec2_item2_desc:
      'Amounts, categories, dates, and labels entered or imported. This data is stored in isolated and secure environments.',
    privacy_sec2_item3_title: 'AI Analysis (Gemini Flash)',
    privacy_sec2_item3_desc:
      'Budget optimization calculations are performed on strictly anonymized payloads (no personal identities). The AI retains no user data for training.',
    privacy_sec2_item4_title: 'Bank Synchronization (Plaid)',
    privacy_sec2_item4_desc:
      'Your banking credentials never touch our servers. Plaid operates in secure, read-only mode compliant with PSD2 regulations.',
    privacy_sec3_title: '3. Security & Certified Sub-processors',
    privacy_sec3_desc:
      'All communications are end-to-end encrypted (TLS/SSL, AES-256). We do NOT and will NEVER sell or monetize your financial data.',
    privacy_sec3_sub1_title: 'Vercel Inc.',
    privacy_sec3_sub1_desc:
      'Secure hosting for application and infrastructure.',
    privacy_sec3_sub2_title: 'Stripe Inc.',
    privacy_sec3_sub2_desc:
      'PCI-DSS certified payment and subscription processing.',
    privacy_sec3_sub3_title: 'Plaid Inc.',
    privacy_sec3_sub3_desc: 'Bank-grade encrypted banking aggregation service.',
    privacy_sec4_title: '4. Data Retention & Right to be Forgotten',
    privacy_sec4_desc:
      'Your data is retained as long as your account remains active. Under the right to erasure (Art. 17 GDPR), you can permanently delete all your data at any moment from your Settings.',
    privacy_sec5_title: '5. Your Rights & Regulatory Authorities (CNIL)',
    privacy_sec5_desc:
      'Under Articles 15 to 22 of the GDPR, you have the right to access, rectify, export, and delete your personal data.',
    privacy_sec5_exercise_label: 'To exercise your rights',
    privacy_sec5_exercise_val:
      'Email leandro.dasilva@bbox.fr (guaranteed response within 30 days).',
    privacy_sec5_cnil_info:
      'In case of unresolved dispute, you have the right to lodge a complaint with the French Data Protection Authority (CNIL - www.cnil.fr).',

    // Cookies & RGPD Consent Banner
    cookies_banner_badge: 'Privacy & Data Protection',
    cookies_banner_title: 'Cookie & Tracker Preferences',
    cookies_banner_desc:
      'We use essential cookies to ensure secure operations on Life-Track. With your consent, we also use anonymous analytics cookies to improve speed and user experience.',
    cookies_accept_all: 'Accept all',
    cookies_reject_all: 'Reject non-essential',
    cookies_customize: 'Customize',
    cookies_modal_title: 'Cookie Preferences',
    cookies_modal_subtitle:
      'Manage your tracker preferences. Your choices are saved and can be modified at any time.',
    cookies_essential_title: 'Essential & Security Cookies',
    cookies_essential_badge: 'Always active',
    cookies_essential_desc:
      'Required for secure login, anti-CSRF protection, and remembering your chosen language and currency.',
    cookies_analytics_title: 'Analytics & Performance',
    cookies_analytics_desc:
      'Anonymous metrics to measure feature usage and optimize Life-Track application performance.',
    cookies_preferences_title: 'User Experience & Preferences',
    cookies_preferences_desc:
      'Saves your advanced dashboard filters and display preferences for smooth navigation.',
    cookies_save_selection: 'Save my choices',
    cookies_policy_link: 'Read our Privacy Policy',
    cookies_footer_btn: 'Cookies',

    // Common
    cancel: 'Cancel',
    save: 'Save',
    loading: 'Loading...',
    success: 'Success',
    error: 'An error occurred',

    // Analytics Pro
    burn_rate_title: 'Burn Rate & Pace',
    daily_average: 'Daily Average',
    projected_month_end: 'Month-end Projection',
    budget_limit: 'Budget Cap',
    projected_savings: 'Projected Savings',
    days_remaining: '{days} days remaining',
    monthly_trend_title: 'Monthly Comparative Trend',
    current_month: 'Current Month',
    previous_month: 'Previous Month',
    budget_rule_title: '50 / 30 / 20 Budget Rule',
    budget_needs: 'Needs (50%)',
    budget_wants: 'Wants (30%)',
    budget_savings: 'Savings (20%)',
    target_label: 'Target',
    // Recurring expenses & deletion
    recurring: 'Recurring',
    recurring_expense_label:
      'Monthly recurring expense (Rent, Subscription, etc.)',
    delete_expense_title: 'Delete "{title}"?',
    delete_expense_desc:
      'This action is irreversible and will remove the expense from your history.',
    delete_recurring_desc:
      'Warning: this expense is marked as monthly recurring. Deleting it will remove it from your history and stop its automatic renewal.',
    confirm_delete: 'Confirm delete',
    deleting: 'Deleting...',

    period_current_month: 'This month',
    period_last_30_days: 'Last 30 days',
    period_last_month: 'Previous month',

    paywall_badge: 'Premium Feature',
    paywall_title: 'Unlock Advanced Analytics',
    paywall_desc:
      'Take full control of your finances with advanced forecasting and tracking tools.',
    paywall_feature_burn_rate:
      'Comparative trends and real-time burn rate monitoring',
    paywall_feature_split:
      '50/30/20 breakdown to balance needs, wants, and savings',
    paywall_feature_forecast:
      'Month-end projections to anticipate cash flow and prevent overdrafts',
    paywall_back_dashboard: 'Back to Dashboard',
    paywall_cta: 'Upgrade to Life-Track Pro',
    close: 'Close',
    bank_sync_manual_warning: 'Bank connected: card payments are imported automatically. Only enter cash or other accounts here.',
  },

  de: {
    // Header & Layout
    secure_space: 'Sicherer Bereich',
    pro_badge: 'PRO',

    // Sidebar
    nav_dashboard: 'Dashboard',
    nav_analytics: 'Analysen',
    nav_pricing: 'Abonnement',
    nav_settings: 'Einstellungen',
    nav_logout: 'Abmelden',
    nav_support: 'Support',
    bank_sync: 'Bank-Synchro',
    sync_active: 'Bank verbunden',
    sync_inactive: 'Bank verbinden',
    plaid_tooltip: '100% sichere Verbindung über Plaid (Nur Lesen)',

    // Dashboard Page
    dashboard_title: 'Finanzübersicht',
    dashboard_subtitle:
      'Verfolgen Sie Ihre Ausgaben und optimieren Sie Ihr Budget',
    dashboard_header_title: 'Dashboard',
    dashboard_header_subtitle: 'Verfolgen Sie Ihre Ausgaben und Abonnements.',
    add_expense: 'Ausgabe hinzufügen',
    export_csv: 'Als CSV exportieren',

    // Welcome State
    welcome_title: 'Willkommen bei Life-Track',
    welcome_desc:
      'Ihr Dashboard ist bereit. Fügen Sie Ihre ersten Ausgaben hinzu, damit die KI Ihr Budget analysieren kann.',
    bank_sync_pro: 'Bank-Synchro (Pro)',

    // Stats Cards & Dashboard
    total_spent: 'Ausgaben diesen Monat',
    monthly_budget: 'Monatsbudget',
    daily_avg: 'Tagesdurchschnitt',
    projected_end: 'Prognose Monatsende',
    vs_last_month: 'im Vergleich zum Vormonat',
    remaining: 'verbleibend',
    spent_30d: 'Ausgaben (30T)',
    pro_analytics: 'Pro-Analysen',
    visualize_expenses:
      'Visualisieren Sie Ihre Ausgaben und Abonnements im Detail.',
    upgrade_premium_btn: 'Auf Premium upgraden',

    // Charts & Analytics & Insights
    spending_evolution: 'Ausgabenentwicklung',
    category_breakdown: 'Kategorieaufteilung',
    recent_transactions: 'Letzte Transaktionen',
    no_transactions: 'Keine Transaktionen aufgezeichnet',
    compare_offers: 'Angebote vergleichen',
    check_error: 'Fehler überprüfen',
    learn_more: 'Mehr erfahren',
    activity_30d: 'Aktivität (30T)',
    breakdown_title: 'Aufschlüsselung',
    by_category: 'Nach Ausgabenkategorie',

    // AI & Advice
    ai_advisor_title: 'KI-Finanzberater',
    ai_advisor_badge: 'KÜNSTLICHE INTELLIGENZ',
    ai_advisor_placeholder: 'Analysieren Sie meine Ausgaben diesen Monat...',
    ai_assistant_title: 'KI-Assistent',
    ready_status: 'Bereit',
    data_progress: 'Daten',
    analyzing_transactions: 'Analysiere Ihre Transaktionen...',
    calculating_savings: 'Berechne potenzielle Einsparungen über Gemini Flash',
    analysis_complete: 'Analyse abgeschlossen!',
    analysis_complete_desc: 'Ihre neuen Spartipps sind direkt unten verfügbar.',
    info_label: 'Information',
    ai_ready_desc:
      'Die KI ist bereit, Einsparungen bei Ihren Verträgen zu identifizieren.',
    add_more_expenses_desc:
      'Fügen Sie noch ein paar Ausgaben hinzu für eine genaue Analyse.',
    calculating_btn: 'Berechnung läuft...',
    activate_pro_coach: 'Pro-Coach aktivieren',
    launch_ai_audit: 'KI-Audit starten',
    ai_disclaimer:
      'KI-generierte Empfehlungen dienen nur zu Informationszwecken. Stellt keine persönliche Finanzberatung dar.',

    // Actions & Buttons & Forms
    expense_btn: 'Ausgabe',
    add_expense_dialog_title: 'Ausgabe hinzufügen',
    add_expense_dialog_desc:
      'Füllen Sie die Details unten aus. Klicken Sie nach Abschluss auf Speichern.',
    edit_expense: 'Ausgabe bearbeiten',
    new_expense: 'Neue Ausgabe',
    description: 'Beschreibung',
    amount: 'Betrag (€)',
    category: 'Kategorie',
    choose_category: 'Kategorie wählen',
    cat_housing: 'Wohnen',
    cat_energy: 'Energie',
    cat_food: 'Lebensmittel',
    cat_transport: 'Transport',
    cat_subscriptions: 'Abonnements',
    cat_leisure: 'Freizeit',
    cat_health: 'Gesundheit',
    cat_other: 'Sonstiges',
    saving: 'Speichern...',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    expense_deleted: 'Ausgabe gelöscht',
    expense_added: 'Ausgabe erfolgreich hinzugefügt!',
    expense_updated: 'Ausgabe erfolgreich aktualisiert!',
    history_title: 'Verlauf',
    no_data: 'Keine Daten',
    exporting_btn: 'Berechne...',
    export_csv_btn: 'Exportieren (CSV)',
    sync_btn: 'Synchronisieren',
    syncing_btn: 'Synchronisiere...',
    disconnect_btn: 'Trennen',
    disconnecting_btn: 'Trenne...',

    // Settings Page
    settings_title: 'Kontoeinstellungen',
    settings_subtitle: 'Verwalten Sie Ihre Sicherheit und Einstellungen',
    profile: 'Profil',
    profile_name: 'Name',
    profile_email: 'E-Mail',
    security_title: 'Konto-Sicherheit',
    security: 'Sicherheit',
    two_factor_title: 'Zwei-Faktor-Authentifizierung (2FA)',
    two_factor_desc:
      'Sichern Sie Ihr Konto mit einem per E-Mail gesendeten Code',
    two_factor_code_email: 'Sicherheitscode per E-Mail gesendet.',
    enabled: 'Aktiviert',
    disabled: 'Deaktiviert',
    two_factor_enabled_toast: '2FA aktiviert',
    two_factor_disabled_toast: '2FA deaktiviert',
    two_factor_error_toast: 'Fehler bei der Änderung',
    change_password_title: 'Passwort ändern',
    change_password_desc:
      'Aktualisieren Sie Ihr Passwort für maximale Sicherheit',
    current_password: 'Aktuelles Passwort',
    current_password_placeholder: '••••••••',
    new_password: 'Neues Passwort',
    new_password_placeholder: 'Mindestens 8 Zeichen',
    confirm_password: 'Neues Passwort bestätigen',
    confirm_password_placeholder: '••••••••',
    change_password_btn: 'Passwort aktualisieren',
    updating_password: 'Wird aktualisiert...',
    password_changed_success: 'Passwort erfolgreich aktualisiert!',
    password_mismatch: 'Passwörter stimmen nicht überein',
    password_invalid_length: 'Das Passwort muss mindestens 8 Zeichen lang sein',
    current_password_incorrect: 'Das aktuelle Passwort ist falsch',
    danger_zone_title: 'Gefahrenzone',
    danger_zone_desc: 'Unwiderrufliche Aktionen für Ihr Konto',
    delete_account_title: 'Konto löschen',
    delete_account_desc:
      'Löscht Ihr Konto und alle zugehörigen Daten dauerhaft',
    delete_account_warning:
      'Diese Aktion kann nicht rückgängig gemacht werden. Alle Ausgaben, KI-Analysen und Bankverbindungen werden unwiderruflich gelöscht.',
    delete_account_btn: 'Mein Konto löschen',
    delete_account_confirm_title: 'Sind Sie absolut sicher?',
    delete_account_confirm_desc:
      'Bitte geben Sie unten "LÖSCHEN" ein, um das dauerhafte Löschen zu bestätigen.',
    delete_account_confirm_input_placeholder: 'Geben Sie LÖSCHEN ein',
    delete_account_confirm_keyword: 'LÖSCHEN',
    deleting_account: 'Wird gelöscht...',
    delete_account_success: 'Ihr Konto wurde gelöscht.',
    language_title: 'Sprache & Währung',
    language_desc: 'Wählen Sie Ihre bevorzugte Anzeigesprache und Währung',
    language_select_label: 'Sprache auswählen',
    currency_select_label: 'Währung auswählen',
    contact_modal_title: 'Support kontaktieren',
    contact_email_placeholder: 'Ihre E-Mail-Adresse',
    contact_subject_placeholder: 'Betreff Ihrer Nachricht',
    contact_message_placeholder: 'Wie können wir Ihnen helfen?',
    contact_send_btn: 'Nachricht senden',
    contact_success_toast: 'Nachricht gesendet!',
    contact_error_toast: 'Fehler beim Senden.',

    // Pricing Page
    pricing_title: 'Bringen Sie Ihre Finanzen aufs nächste Level',
    pricing_subtitle:
      'Schalten Sie das volle Potenzial Ihres Finanzmanagements frei',
    plan_free: 'Kostenloser Plan',
    plan_pro: 'Premium-Plan',
    price_pro: '9,99 €',
    per_month: '/ Monat',
    subscribe_button: 'Jetzt abonnieren',
    current_plan: 'Ihr aktueller Plan',
    pro_member: 'Pro-Mitglied',
    subscription_active: 'Ihr Abonnement ist aktiv',
    active_desc:
      'Sie nutzen derzeit alle unbegrenzten Funktionen von Life-Track.',
    stripe_portal_desc:
      'Um Ihre Zahlungsmethode zu ändern, Rechnungen anzuzeigen oder Ihr Abonnement zu verwalten, rufen Sie Ihren sicheren Stripe-Bereich auf.',
    manage_subscription: 'Abonnement verwalten',
    monthly: 'Monatlich',
    annual: 'Jährlich',
    monthly_desc: 'Volle Flexibilität, Monat für Monat.',
    annual_desc: 'Die beste Wahl, um Ihre Finanzen zu transformieren.',
    subscribe_monthly: 'Monatlich abonnieren',
    subscribe_annual: 'Jährlich abonnieren',
    unlimited_ai: 'Unbegrenzte KI-Analysen',
    detailed_charts: 'Detaillierte Diagramme',
    export_csv_pdf: 'CSV/PDF-Export',
    priority_support: 'Prioritärer Support',
    best_value: 'Bestes Angebot',

    // Premium features list
    feature_bank_sync: 'Unbegrenzte automatische Banksynchronisierung',
    feature_ai_advice: 'Personalisierter KI-Finanzberater',
    feature_unlimited_export: 'Unbegrenzte CSV-Exporte & detaillierte Analysen',
    feature_multi_currency: 'Multi-Währungs- und Multi-Konto-Verwaltung',
    feature_priority_support: 'Prioritärer Kundensupport rund um die Uhr',

    // Landing Page
    landing_hero_title_1: 'Ihr Geld verdiente',
    landing_hero_title_2: 'eine bessere Übersicht',
    landing_hero_subtitle:
      'Life-Track nutzt KI, um Ihre Gewohnheiten zu analysieren und jeden Euro zu identifizieren, den Sie sparen können',
    landing_hero_cta: 'Jetzt sparen',
    landing_login_btn: 'Anmelden',
    landing_trust_title: 'Warum uns vertrauen',
    landing_security_title: 'Banksicherheit',
    landing_security_desc:
      'Ihre Anmeldedaten gelangen niemals auf unsere Server. Wir verwenden eine Verschlüsselung nach Militärstandard (AES-256) zum Schutz Ihrer Daten.',
    landing_privacy_title: 'Privatsphäre',
    landing_privacy_desc:
      'Kein Weiterverkauf von Daten. Ihr Finanzleben ist und bleibt privat.',
    landing_sovereignty_title: 'Europäische Souveränität',
    landing_sovereignty_desc:
      'Alle Ihre Daten werden auf sicheren Servern in Europa gespeichert. Vollständige DSGVO-Konformität für absolute Sicherheit.',
    landing_faq_title: 'Häufig gestellte Fragen',
    landing_faq_q_sync: 'Wie funktioniert die Synchronisation mit meiner Bank?',
    landing_faq_a_sync:
      'Life-Track nutzt Plaid, den weltweiten Sicherheitsstandard, dem Millionen vertrauen. Ihre Verbindung ist schreibgeschützt: Die KI analysiert Transaktionen, um Einsparungen zu erkennen, Überweisungen oder Änderungen sind technisch unmöglich.',
    landing_faq_q1: 'Kann Life-Track Überweisungen von meinem Konto tätigen?',
    landing_faq_a1:
      'Absolut nicht. Wir verwenden Plaid, den weltweiten Standard für Banksicherheit. Ihre Verbindung ist schreibgeschützt: Wir können Transaktionen nur analysieren, aber niemals Geld bewegen.',
    landing_faq_q2: 'Hat die KI Zugriff auf meine echte Identität?',
    landing_faq_a2:
      'Nein. Vor der Analyse durch Gemini werden Ihre Daten anonymisiert. Die KI sieht nur Beträge und Beschreibungen, aber niemals Ihren Namen, Ihre Adresse oder Kontonummer.',
    landing_faq_q3: 'Kann ich mein Abonnement einfach kündigen?',
    landing_faq_a3:
      'Ja, jederzeit mit einem Klick in Ihrem Dashboard. Es gibt keine Mindestlaufzeit. Nach der Kündigung behalten Sie Ihren Premium-Zugang bis zum Ende des bezahlten Zeitraums.',
    landing_footer_rights: 'Alle Rechte vorbehalten.',
    landing_footer_cgv: 'AGB',
    landing_footer_privacy: 'Datenschutz',
    landing_footer_legal: 'Impressum',
    nav_cgv: 'AGB',
    nav_privacy: 'Datenschutz',
    nav_mentions_legales: 'Impressum',

    // Authentication
    auth_login_title: 'Anmeldung',
    auth_login_desc: 'Greifen Sie auf Ihren Life-Track-Bereich zu',
    auth_registered_success: 'Konto erstellt! Bitte jetzt anmelden.',
    auth_email_label: 'E-Mail',
    auth_email_placeholder: 'name@beispiel.de',
    auth_password_label: 'Passwort',
    auth_password_min_label: 'Passwort (mind. 8 Zeichen)',
    auth_forgot_password: 'Passwort vergessen?',
    auth_hide_password: 'Passwort verbergen',
    auth_show_password: 'Passwort anzeigen',
    auth_login_btn: 'Anmelden',
    auth_processing: 'Verarbeitung...',
    auth_verify_code_btn: 'Code überprüfen',
    auth_new_to_app: 'Neu bei Life-Track?',
    auth_create_account: 'Konto erstellen',
    auth_back_home: 'Zurück zur Startseite',
    auth_2fa_verification_title: 'Verifizierung',
    auth_2fa_verification_desc: 'Geben Sie den per E-Mail erhaltenen Code ein.',
    auth_security_code: 'Sicherheitscode',
    auth_verifying_code: 'Wird überprüft...',
    auth_code_sent_toast: 'Ein Sicherheitscode wurde per E-Mail gesendet.',
    auth_register_title: 'Konto erstellen',
    auth_register_desc: 'Geben Sie Ihre Daten ein, um Life-Track beizutreten',
    auth_name_label: 'Vollständiger Name',
    auth_name_placeholder: 'Max Mustermann',
    auth_register_btn: 'Registrieren',
    auth_creating_account: 'Wird erstellt...',
    auth_already_have_account: 'Bereits ein Konto?',
    auth_reset_title: 'Passwort vergessen?',
    auth_reset_desc:
      'Geben Sie Ihre E-Mail ein, um einen Link zum Zurücksetzen zu erhalten.',
    auth_send_link_btn: 'Link senden',
    auth_sending: 'Wird gesendet...',
    auth_back_to_login: 'Zurück zur Anmeldung',
    auth_new_password_title: 'Neues Passwort',
    auth_new_password_desc: 'Wählen Sie Ihr neues sicheres Passwort.',
    auth_save_password_btn: 'Passwort speichern',
    auth_updating: 'Wird aktualisiert...',

    // Terms waiver & CGV
    pricing_terms_agreement:
      'Ich akzeptiere die AGB und verlange die sofortige Bereitstellung der digitalen Dienste. Gemäß den Verbraucherschutzrichtlinien (Richtlinie 2011/83/EU) verzichte ich ausdrücklich auf mein 14-tägiges Widerrufsrecht, um sofortigen Zugriff auf die Premium-Funktionen zu erhalten.',
    cgv_title: 'Allgemeine Geschäftsbedingungen (AGB)',
    cgv_back: 'Zurück',
    cgv_legal_precedence_badge: 'Rechtlicher Hinweis',
    cgv_legal_precedence_text:
      'Diese Allgemeinen Geschäftsbedingungen unterliegen französischem Recht. Die französische Sprachfassung ist die offizielle Vertragsfassung und hat im Streitfall oder bei Auslegungsfragen Vorrang vor Übersetzungen.',
    cgv_section1_title: '1. Vertragsgegenstand',
    cgv_section1_desc:
      'Diese AGB regeln den Erwerb von „Premium“-Abonnements der Life-Track-Anwendung, herausgegeben von DA SILVA COSTA Léandro José EI.',
    cgv_section2_title: '2. Leistungen und Funktionen',
    cgv_section2_desc:
      'Das Premium-Abonnement umfasst den Zugriff auf KI-gestützte Finanzanalysen (Gemini), sichere automatische Banksynchronisation (Plaid), detaillierte Diagramme, unbegrenzte Exporte und bevorzugten Kundensupport.',
    cgv_section3_title: '3. Preise und Zahlung',
    cgv_section3_desc:
      'Der Preis beträgt 9,99 € inkl. MwSt. pro Monat (ohne Bindung) oder 99,00 € inkl. MwSt. pro Jahr. Die Zahlungsabwicklung erfolgt sicher und PCI-DSS-zertifiziert über Stripe.',
    cgv_section4_title: '4. Widerrufsrecht und ausdrücklicher Verzicht',
    cgv_section4_desc:
      'Gemäß Artikel L.221-28 13° des französischen Verbraucherschutzgesetzes und der EU-Richtlinie 2011/83/EU für digitale Inhalte verlangt der Kunde ausdrücklich die sofortige Bereitstellung der Dienstleistung nach Zahlung und verzichtet ausdrücklich auf das 14-tägige Widerrufsrecht für den sofortigen Zugriff auf die KI-Tools.',
    cgv_section5_title: '5. Haftungsausschluss (Künstliche Intelligenz)',
    cgv_section5_desc:
      'Life-Track bietet auf künstlicher Intelligenz basierende Analysen. Diese dienen ausschließlich Informationszwecken und stellen keine Finanz-, Steuer-, Rechts- oder Buchhaltungsberatung dar. Der Nutzer bleibt allein verantwortlich für seine Finanzentscheidungen.',
    cgv_section5_sub:
      'Der Anbieter haftet nicht für direkte oder indirekte finanzielle Schäden, die sich aus der Interpretation von KI-Analysen ergeben.',
    cgv_section6_title: '6. Datenschutz (DSGVO)',
    cgv_section6_desc:
      'Ihre Daten werden streng nach der DSGVO verarbeitet, sind mit AES-256 verschlüsselt und werden niemals weiterverkauft. Sie haben jederzeit das Recht auf Auskunft, Berichtigung und Löschung.',
    cgv_section7_title: '7. Anwendbares Recht und Gerichtsstand',
    cgv_section7_desc:
      'Diese Bedingungen unterliegen ausschließlich französischem Recht. Für alle Streitigkeiten sind ausschließlich die zuständigen französischen Gerichte zuständig.',

    // Legal Notices
    legal_title: 'Impressum / Rechtliche Hinweise',
    legal_back: 'Zurück',
    legal_precedence_badge: 'Rechtlicher Hinweis',
    legal_precedence_text:
      'Dieser Dienst wird in Frankreich betrieben und unterliegt französischem Recht. Die französische Version des Impressums ist maßgebend.',
    legal_section1_title: '1. Diensteanbieter / Herausgeber',
    legal_section1_name: 'Name / Unternehmen',
    legal_section1_name_val: 'DA SILVA COSTA Léandro José EI',
    legal_section1_address: 'Geschäftsadresse',
    legal_section1_address_val: '3 B Rue de Bailly - 76190 Yvetot, Frankreich',
    legal_section1_siret: 'Handelsregister / SIRET',
    legal_section1_siret_val: 'Registrierung in Bearbeitung / [AUSSTEHEND]',
    legal_section1_email: 'E-Mail-Kontakt',
    legal_section1_email_val: 'leandro.dasilva@bbox.fr',
    legal_section1_dir: 'Verantwortlich für den Inhalt',
    legal_section1_dir_val: 'DA SILVA COSTA Léandro José',
    legal_section2_title: '2. Webhosting',
    legal_section2_host: 'Hosting-Anbieter',
    legal_section2_host_val: 'Vercel Inc.',
    legal_section2_host_address: 'Adresse des Hosters',
    legal_section2_host_address_val:
      '440 N Barranca Ave #4133, Covina, CA 91723, Vereinigte Staaten',
    legal_section2_host_site: 'Webseite des Hosters',
    legal_section3_title: '3. Geistiges Eigentum',
    legal_section3_desc:
      'Die Marke Life-Track, Logos, Designelemente, Algorithmen und alle Inhalte sind urheberrechtlich geschützt. Jede unbefugte Nutzung oder Vervielfältigung ist strengstens untersagt.',
    legal_section4_title: '4. Anwendbares Recht & Gerichtsstand',
    legal_section4_desc:
      'Dieses Impressum unterliegt französischem Recht. Für alle Streitigkeiten sind ausschließlich die zuständigen französischen Gerichte zuständig.',

    // Datenschutz
    privacy_title: 'Datenschutzerklärung & DSGVO',
    privacy_back: 'Zurück',
    privacy_legal_precedence_badge: 'Rechtlicher Hinweis',
    privacy_legal_precedence_text:
      'Diese Datenschutzrichtlinie entspricht der Datenschutz-Grundverordnung (DSGVO). Bei Streitigkeiten gilt die französische Fassung.',
    privacy_sec1_title: '1. Verantwortliche Stelle',
    privacy_sec1_desc:
      'Der Schutz Ihrer Privatsphäre hat höchste Priorität. Ihre Daten werden gemäß der Datenschutz-Grundverordnung (DSGVO - EU 2016/679) verarbeitet.',
    privacy_sec1_resp_label: 'Verantwortlicher',
    privacy_sec1_resp_val: 'DA SILVA COSTA Léandro José EI',
    privacy_sec1_contact_label: 'Datenschutzkontakt',
    privacy_sec2_title: '2. Erhobene Daten & Anonymisierung',
    privacy_sec2_desc:
      'Wir wenden das Prinzip der Datenminimierung an (Art. 5 DSGVO): Es werden nur Daten verarbeitet, die für die Budgetverwaltung zwingend erforderlich sind.',
    privacy_sec2_item1_title: 'Identität & Anmeldung',
    privacy_sec2_item1_desc:
      'E-Mail-Adresse und kryptografisch gehashtes Passwort. Ihre Zugangsdaten werden niemals an Dritte weitergegeben.',
    privacy_sec2_item2_title: 'Ausgaben & Budgets',
    privacy_sec2_item2_desc:
      'Eingegebene oder importierte Beträge, Kategorien und Daten. Speicherung in isolierten und geschützten Umgebungen.',
    privacy_sec2_item3_title: 'KI-Analyse (Gemini Flash)',
    privacy_sec2_item3_desc:
      'Budgetberechnungen erfolgen über vollständig anonymisierte Datenstrukturen. Die KI speichert keine Daten für Trainingszwecke.',
    privacy_sec2_item4_title: 'Bank-Synchronisation (Plaid)',
    privacy_sec2_item4_desc:
      'Ihre Bankzugangsdaten erreichen niemals unsere Server. Plaid arbeitet im schreibgeschützten Modus (PSD2-Standard).',
    privacy_sec3_title: '3. Sicherheit & Zertifizierte Auftragsverarbeiter',
    privacy_sec3_desc:
      'Alle Datenübertragungen sind durchgehend verschlüsselt (TLS/SSL, AES-256). Wir verkaufen NIEMALS Ihre Finanzdaten.',
    privacy_sec3_sub1_title: 'Vercel Inc.',
    privacy_sec3_sub1_desc: 'Sicheres Hosting für Anwendung und Infrastruktur.',
    privacy_sec3_sub2_title: 'Stripe Inc.',
    privacy_sec3_sub2_desc:
      'PCI-DSS-zertifizierte Abwicklung von Zahlungen und Abonnements.',
    privacy_sec3_sub3_title: 'Plaid Inc.',
    privacy_sec3_sub3_desc: 'Sichere Banking-Integration auf Bankenniveau.',
    privacy_sec4_title: '4. Datenspeicherung & Recht auf Vergessenwerden',
    privacy_sec4_desc:
      'Ihre Daten bleiben gespeichert, solange Ihr Konto aktiv ist. Gemäß Art. 17 DSGVO können Sie jederzeit alle Ihre Daten unwiderruflich in den Kontoeinstellungen löschen.',
    privacy_sec5_title: '5. Ihre Rechte & Aufsichtsbehörden',
    privacy_sec5_desc:
      'Gemäß Art. 15 bis 22 DSGVO haben Sie das Recht auf Auskunft, Berichtigung, Datenübertragbarkeit und Löschung.',
    privacy_sec5_exercise_label: 'Zur Ausübung Ihrer Rechte',
    privacy_sec5_exercise_val:
      'E-Mail an leandro.dasilva@bbox.fr (Antwort binnen maximal 30 Tagen).',
    privacy_sec5_cnil_info:
      'Bei ungelösten Beschwerden können Sie sich an die zuständige Datenschutzbehörde wenden (CNIL - www.cnil.fr).',

    // Cookies & RGPD Consent Banner
    cookies_banner_badge: 'Schutz Ihrer Privatsphäre',
    cookies_banner_title: 'Cookie- & Tracker-Einstellungen',
    cookies_banner_desc:
      'Wir verwenden essenzielle Cookies für Sicherheit und Kernfunktionen von Life-Track. Mit Ihrer Zustimmung nutzen wir anonymisierte Analysen zur Leistungsverbesserung.',
    cookies_accept_all: 'Alle akzeptieren',
    cookies_reject_all: 'Nur essenzielle',
    cookies_customize: 'Anpassen',
    cookies_modal_title: 'Cookie-Einstellungen',
    cookies_modal_subtitle:
      'Verwalten Sie Ihre Einstellungen. Ihre Auswahl wird gespeichert und kann jederzeit geändert werden.',
    cookies_essential_title: 'Essenzielle Cookies & Sicherheit',
    cookies_essential_badge: 'Immer aktiv',
    cookies_essential_desc:
      'Notwendig für sichere Anmeldung, CSRF-Schutz und Speicherung von Sprache und Währung.',
    cookies_analytics_title: 'Reichweitenmessung & Performance',
    cookies_analytics_desc:
      'Anonyme Nutzungsstatistiken zur Optimierung der Systemgeschwindigkeit und Benutzerführung.',
    cookies_preferences_title: 'Personalisierung & Komfort',
    cookies_preferences_desc:
      'Speichert erweiterte Dashboard-Filter und Darstellungsoptionen.',
    cookies_save_selection: 'Auswahl speichern',
    cookies_policy_link: 'Datenschutzerklärung einsehen',
    cookies_footer_btn: 'Cookies',

    // Common
    cancel: 'Abbrechen',
    save: 'Speichern',
    loading: 'Laden...',
    success: 'Erfolg',
    error: 'Ein Fehler ist aufgetreten',

    // Analytics Pro
    burn_rate_title: 'Ausgabenrate & Tempo',
    daily_average: 'Tagesdurchschnitt',
    projected_month_end: 'Monatsend-Prognose',
    budget_limit: 'Budgetgrenze',
    projected_savings: 'Geschätzte Ersparnisse',
    days_remaining: 'Noch {days} Tage',
    monthly_trend_title: 'Monatlicher Vergleichstrend',
    current_month: 'Aktueller Monat',
    previous_month: 'Vorheriger Monat',
    budget_rule_title: '50 / 30 / 20 Budgetregel',
    budget_needs: 'Grundbedürfnisse (50%)',
    budget_wants: 'Wünsche & Freizeit (30%)',
    budget_savings: 'Sparen & Zukunft (20%)',
    target_label: 'Ziel',
    // Wiederkehrende Ausgaben & Löschen
    recurring: 'Wiederkehrend',
    recurring_expense_label:
      'Monatlich wiederkehrende Ausgabe (Miete, Abo usw.)',
    delete_expense_title: '„{title}“ löschen?',
    delete_expense_desc:
      'Diese Aktion kann nicht rückgängig gemacht werden und entfernt die Ausgabe aus Ihrem Verlauf.',
    delete_recurring_desc:
      'Achtung: Diese Ausgabe ist als monatlich wiederkehrend markiert. Durch das Löschen wird sie aus Ihrem Verlauf entfernt und die automatische Verlängerung gestoppt.',
    confirm_delete: 'Löschen bestätigen',
    deleting: 'Wird gelöscht...',

    period_current_month: 'Diesen Monat',
    period_last_30_days: 'Letzte 30 Tage',
    period_last_month: 'Letzter Monat',
    paywall_badge: 'Premium-Funktion',
    paywall_title: 'Erweiterte Analysen freischalten',
    paywall_desc:
      'Übernehmen Sie die volle Kontrolle über Ihre Finanzen mit modernen Prognosetools.',
    paywall_feature_burn_rate:
      'Vergleichskurven und Überwachung Ihrer Ausgabengeschwindigkeit',
    paywall_feature_split:
      '50/30/20-Aufteilung für Grundbedürfnisse, Wünsche und Ersparnisse',
    paywall_feature_forecast:
      'Monatsend-Prognosen zur Vermeidung von Überziehungen',
    paywall_back_dashboard: 'Zurück zum Dashboard',
    paywall_cta: 'Auf Life-Track Pro upgraden',
    close: 'Schließen',

    bank_sync_manual_warning: 'Bank verbunden: Kartenzahlungen werden automatisch importiert. Erfassen Sie hier nur Bargeld oder andere Konten.',
  },

  es: {
    // Header & Layout
    secure_space: 'Espacio seguro',
    pro_badge: 'PRO',

    // Sidebar
    nav_dashboard: 'Panel de control',
    nav_analytics: 'Análisis',
    nav_pricing: 'Suscripción',
    nav_settings: 'Ajustes',
    nav_logout: 'Cerrar sesión',
    nav_support: 'Soporte',
    bank_sync: 'Sincro Bancaria',
    sync_active: 'Banco Conectado',
    sync_inactive: 'Conectar mi banco',
    plaid_tooltip: 'Conexión 100% segura mediante Plaid (Solo lectura)',

    // Dashboard Page
    dashboard_title: 'Resumen Financiero',
    dashboard_subtitle: 'Siga sus gastos y optimice su presupuesto diario',
    dashboard_header_title: 'Panel de Control',
    dashboard_header_subtitle: 'Seguimiento de sus gastos y suscripciones.',
    add_expense: 'Añadir gasto',
    export_csv: 'Exportar a CSV',

    // Welcome State
    welcome_title: 'Bienvenido a Life-Track',
    welcome_desc:
      'Su panel de control está listo. Empiece añadiendo sus primeros gastos para que la IA pueda analizar su presupuesto.',
    bank_sync_pro: 'Sincro bancaria (Pro)',

    // Stats Cards & Dashboard
    total_spent: 'Gastos de este mes',
    monthly_budget: 'Presupuesto mensual',
    daily_avg: 'Promedio diario',
    projected_end: 'Proyección fin de mes',
    vs_last_month: 'en comparación con el mes pasado',
    remaining: 'restante',
    spent_30d: 'Gastos (30D)',
    pro_analytics: 'Análisis Pro',
    visualize_expenses: 'Visualice sus gastos y suscripciones en detalle.',
    upgrade_premium_btn: 'Obtener Premium',

    // Charts & Analytics & Insights
    spending_evolution: 'Evolución de gastos',
    category_breakdown: 'Desglose por categoría',
    recent_transactions: 'Últimas transacciones',
    no_transactions: 'No hay transacciones registradas',
    compare_offers: 'Comparar ofertas',
    check_error: 'Comprobar error',
    learn_more: 'Saber más',
    activity_30d: 'Actividad (30D)',
    breakdown_title: 'Desglose',
    by_category: 'Por categoría de gastos',

    // AI & Advice
    ai_advisor_title: 'Asesor Financiero IA',
    ai_advisor_badge: 'INTELIGENCIA ARTIFICIAL',
    ai_advisor_placeholder: 'Analiza mis gastos de este mes...',
    ai_assistant_title: 'Asistente IA',
    ready_status: 'Listo',
    data_progress: 'Datos',
    analyzing_transactions: 'Analizando sus transacciones...',
    calculating_savings: 'Calculando ahorros potenciales con Gemini Flash',
    analysis_complete: '¡Análisis completado!',
    analysis_complete_desc:
      'Sus nuevos consejos de ahorro están disponibles justo abajo.',
    info_label: 'Información',
    ai_ready_desc:
      'La IA está lista para identificar ahorros en sus contratos.',
    add_more_expenses_desc:
      'Añada algunas dazas más para permitir un análisis preciso.',
    calculating_btn: 'Calculando...',
    activate_pro_coach: 'Activar Coach Pro',
    launch_ai_audit: 'Iniciar Auditoría IA',
    ai_disclaimer:
      'Recomendaciones generadas por IA solo con fines informativos. No constituye asesoramiento financiero personalizado.',

    // Actions & Buttons & Forms
    expense_btn: 'Gasto',
    add_expense_dialog_title: 'Añadir un gasto',
    add_expense_dialog_desc:
      'Rellene los detalles a continuación. Haga clic en guardar al finalizar.',
    edit_expense: 'Editar gasto',
    new_expense: 'Nuevo gasto',
    description: 'Descripción',
    amount: 'Monto (€)',
    category: 'Categoría',
    choose_category: 'Elegir una categoría',
    cat_housing: 'Vivienda',
    cat_energy: 'Energía',
    cat_food: 'Alimentación',
    cat_transport: 'Transporte',
    cat_subscriptions: 'Suscripciones',
    cat_leisure: 'Ocio',
    cat_health: 'Salud',
    cat_other: 'Otro',
    saving: 'Guardando...',
    edit: 'Editar',
    delete: 'Eliminar',
    expense_deleted: 'Gasto eliminado',
    expense_added: '¡Gasto añadido con éxito!',
    expense_updated: '¡Gasto actualizado con éxito!',
    history_title: 'Historial',
    no_data: 'Sin datos',
    exporting_btn: 'Calculando...',
    export_csv_btn: 'Exportar (CSV)',
    sync_btn: 'Sincronizar',
    syncing_btn: 'Sincronizando...',
    disconnect_btn: 'Desconectar',
    disconnecting_btn: 'Desconectando...',

    // Settings Page
    settings_title: 'Configuración de la cuenta',
    settings_subtitle: 'Gestione su seguridad y preferencias',
    profile: 'Perfil',
    profile_name: 'Nombre',
    profile_email: 'Correo electrónico',
    security_title: 'Seguridad de la cuenta',
    security: 'Seguridad',
    two_factor_title: 'Autenticación de dos factores (2FA)',
    two_factor_desc:
      'Asegure su cuenta con un código enviado por correo electrónico',
    two_factor_code_email:
      'Código de seguridad enviado por correo electrónico.',
    enabled: 'Activado',
    disabled: 'Desactivado',
    two_factor_enabled_toast: '2FA activado',
    two_factor_disabled_toast: '2FA desactivado',
    two_factor_error_toast: 'Error al modificar',
    change_password_title: 'Cambiar contraseña',
    change_password_desc: 'Actualice su contraseña para proteger su cuenta',
    current_password: 'Contraseña actual',
    current_password_placeholder: '••••••••',
    new_password: 'Nueva contraseña',
    new_password_placeholder: 'Mínimo 8 caracteres',
    confirm_password: 'Confirmar nueva contraseña',
    confirm_password_placeholder: '••••••••',
    change_password_btn: 'Actualizar contraseña',
    updating_password: 'Actualizando...',
    password_changed_success: '¡Contraseña actualizada con éxito!',
    password_mismatch: 'Las contraseñas no coinciden',
    password_invalid_length: 'La contraseña debe tener al menos 8 caracteres',
    current_password_incorrect: 'La contraseña actual es incorrecta',
    danger_zone_title: 'Zona de peligro',
    danger_zone_desc: 'Acciones irreversibles en su cuenta',
    delete_account_title: 'Eliminar mi cuenta',
    delete_account_desc: 'Elimina permanentemente su cuenta y todos sus datos',
    delete_account_warning:
      'Esta acción no se puede deshacer. Todos sus gastos, auditorías de IA y conexiones bancarias se eliminarán definitivamente.',
    delete_account_btn: 'Eliminar mi cuenta',
    delete_account_confirm_title: '¿Está absolutamente seguro?',
    delete_account_confirm_desc:
      'Por favor, escriba "ELIMINAR" abajo para confirmar la eliminación definitiva.',
    delete_account_confirm_input_placeholder: 'Escriba ELIMINAR para confirmar',
    delete_account_confirm_keyword: 'ELIMINAR',
    deleting_account: 'Eliminando...',
    delete_account_success: 'Su cuenta ha sido eliminada con éxito.',
    language_title: 'Idioma y Moneda',
    language_desc: 'Elija su idioma y moneda de visualización preferidos',
    language_select_label: 'Seleccionar idioma',
    currency_select_label: 'Seleccionar moneda',
    contact_modal_title: 'Contactar soporte',
    contact_email_placeholder: 'Su correo electrónico',
    contact_subject_placeholder: 'Asunto del mensaje',
    contact_message_placeholder: '¿Cómo podemos ayudarle?',
    contact_send_btn: 'Enviar mensaje',
    contact_success_toast: '¡Mensaje enviado!',
    contact_error_toast: 'Error al enviar.',

    // Pricing Page
    pricing_title: 'Pase al siguiente nivel',
    pricing_subtitle: 'Desbloquee todo el potencial de su gestión financiera',
    plan_free: 'Plan Gratuito',
    plan_pro: 'Plan Premium',
    price_pro: '9,99 €',
    per_month: '/ mes',
    subscribe_button: 'Suscribirse ahora',
    current_plan: 'Su plan actual',
    pro_member: 'Miembro Pro',
    subscription_active: 'Su suscripción está activa',
    active_desc:
      'Actualmente disfruta de todas las funciones ilimitadas de Life-Track.',
    stripe_portal_desc:
      'Para modificar su método de pago, consultar facturas o gestionar su suscripción, acceda a su área segura de Stripe.',
    manage_subscription: 'Gestionar mi suscripción',
    monthly: 'Mensual',
    annual: 'Anual',
    monthly_desc: 'Total flexibilidad, mes a mes.',
    annual_desc: 'La mejor opción para transformar sus finanzas.',
    subscribe_monthly: 'Suscribirse al mes',
    subscribe_annual: 'Suscribirse al año',
    unlimited_ai: 'Análisis IA ilimitados',
    detailed_charts: 'Gráficos detallados',
    export_csv_pdf: 'Exportación CSV/PDF',
    priority_support: 'Soporte prioritario',
    best_value: 'Mejor oferta',

    // Premium features list
    feature_bank_sync: 'Sincronización bancaria automática e ilimitada',
    feature_ai_advice: 'Asesor financiero IA personalizado',
    feature_unlimited_export:
      'Exportaciones CSV e informes detallados ilimitados',
    feature_multi_currency: 'Gestión multimoneda y multicuenta',
    feature_priority_support: 'Atención al cliente prioritaria 24/7',

    // Landing Page
    landing_hero_title_1: 'Tu dinero merecía',
    landing_hero_title_2: 'una mejor visión',
    landing_hero_subtitle:
      'Life-Track utiliza IA para analizar tus hábitos e identificar cada euro que puedes ahorrar',
    landing_hero_cta: 'Empezar a ahorrar',
    landing_login_btn: 'Iniciar sesión',
    landing_trust_title: 'Por qué confiar en nosotros',
    landing_security_title: 'Seguridad Bancaria',
    landing_security_desc:
      'Tus credenciales nunca pasan por nuestros servidores. Utilizamos cifrado de nivel militar (AES-256) para proteger tus datos.',
    landing_privacy_title: 'Privacidad',
    landing_privacy_desc:
      'Cero reventa de datos. Tu vida financiera es privada y seguirá siéndolo.',
    landing_sovereignty_title: 'Soberanía Europea',
    landing_sovereignty_desc:
      'Todos tus datos se almacenan en servidores seguros en Europa. Cumplimiento total del RGPD para una tranquilidad absoluta.',
    landing_faq_title: 'Preguntas frecuentes',
    landing_faq_q_sync: '¿Cómo funciona la sincronización con mi banco?',
    landing_faq_a_sync:
      'Life-Track utiliza Plaid, el estándar mundial de seguridad utilizado por millones de usuarios. Tu conexión es de solo lectura: la IA analiza tus transacciones para identificar ahorros, pero es técnicamente imposible realizar transferencias o modificar tus cuentas.',
    landing_faq_q1: '¿Puede Life-Track hacer transferencias desde mi cuenta?',
    landing_faq_a1:
      'En absoluto. Utilizamos Plaid, el estándar mundial de seguridad bancaria. Tu conexión es de solo lectura: podemos ver las transacciones para analizarlas, pero es técnicamente imposible mover tu dinero.',
    landing_faq_q2: '¿La IA tiene acceso a mi identidad real?',
    landing_faq_a2:
      'No. Antes de ser analizados por Gemini, tus datos son anonimizados. La IA ve importes y conceptos (ej: Starbucks 5€), pero nunca tu nombre, dirección o número de cuenta.',
    landing_faq_q3: '¿Puedo cancelar mi suscripción fácilmente?',
    landing_faq_a3:
      'Sí, en cualquier momento y con un solo clic desde tu Panel. No hay ningún compromiso. Una vez cancelado, conservas el acceso Premium hasta el final del periodo pagado.',
    landing_footer_rights: 'Todos los derechos reservados.',
    landing_footer_cgv: 'CGV',
    landing_footer_privacy: 'Privacidad',
    landing_footer_legal: 'Aviso Legal',
    nav_cgv: 'CGV',
    nav_privacy: 'Privacidad',
    nav_mentions_legales: 'Aviso Legal',

    // Authentication
    auth_login_title: 'Iniciar sesión',
    auth_login_desc: 'Acceda a su espacio Life-Track',
    auth_registered_success: '¡Cuenta creada! Inicie sesión ahora.',
    auth_email_label: 'Correo electrónico',
    auth_email_placeholder: 'nombre@ejemplo.com',
    auth_password_label: 'Contraseña',
    auth_password_min_label: 'Contraseña (mín. 8 caract.)',
    auth_forgot_password: '¿Olvidó?',
    auth_hide_password: 'Ocultar contraseña',
    auth_show_password: 'Mostrar contraseña',
    auth_login_btn: 'Iniciar sesión',
    auth_processing: 'Procesando...',
    auth_verify_code_btn: 'Verificar código',
    auth_new_to_app: '¿Nuevo en Life-Track?',
    auth_create_account: 'Crear una cuenta',
    auth_back_home: 'Volver al inicio',
    auth_2fa_verification_title: 'Verificación',
    auth_2fa_verification_desc:
      'Introduzca el código recibido por correo electrónico.',
    auth_security_code: 'Código de seguridad',
    auth_verifying_code: 'Verificando...',
    auth_code_sent_toast:
      'Se ha enviado un código de seguridad por correo electrónico.',
    auth_register_title: 'Crear una cuenta',
    auth_register_desc: 'Introduzca su información para unirse a Life-Track',
    auth_name_label: 'Nombre completo',
    auth_name_placeholder: 'Juan Pérez',
    auth_register_btn: 'Registrarse',
    auth_creating_account: 'Creando cuenta...',
    auth_already_have_account: '¿Ya tiene una cuenta?',
    auth_reset_title: '¿Olvidó su contraseña?',
    auth_reset_desc:
      'Introduzca su correo electrónico para recibir un enlace de restablecimiento.',
    auth_send_link_btn: 'Enviar enlace',
    auth_sending: 'Enviando...',
    auth_back_to_login: 'Volver a iniciar sesión',
    auth_new_password_title: 'Nueva contraseña',
    auth_new_password_desc: 'Elija su nueva contraseña segura.',
    auth_save_password_btn: 'Guardar contraseña',
    auth_updating: 'Actualizando...',

    // Terms waiver & CGV
    pricing_terms_agreement:
      'Acepto los Términos y Condiciones y solicito la ejecución inmediata del servicio digital. De conformidad con la normativa de consumo (Directiva 2011/83/UE), renuncio expresamente a mi derecho de desistimiento de 14 días para acceder inmediatamente a las funciones Premium.',
    cgv_title: 'Términos y Condiciones Generales (CGV)',
    cgv_back: 'Volver',
    cgv_legal_precedence_badge: 'Aviso Legal',
    cgv_legal_precedence_text:
      'Los presentes Términos y Condiciones se rigen por la legislación francesa. La versión en lengua francesa constituye la versión contractual oficial y prevalecerá sobre cualquier traducción en caso de discrepancia o litigio.',
    cgv_section1_title: '1. Objeto',
    cgv_section1_desc:
      'Las presentes CGV rigen la suscripción a los planes «Premium» de la aplicación Life-Track, editada por DA SILVA COSTA Léandro José EI.',
    cgv_section2_title: '2. Servicios y Funcionalidades',
    cgv_section2_desc:
      'La suscripción Premium brinda acceso a análisis financieros por Inteligencia Artificial (Gemini), sincronización bancaria automática segura (Plaid), gráficos avanzados, exportaciones ilimitadas y soporte prioritario.',
    cgv_section3_title: '3. Tarifas y Pago',
    cgv_section3_desc:
      'La tarifa es de 9,99 € IVA incl. al mes (sin permanencia) o 99,00 € IVA incl. al año. El procesamiento de pagos está asegurado y certificado PCI-DSS por Stripe.',
    cgv_section4_title: '4. Derecho de desistimiento y Renuncia expresa',
    cgv_section4_desc:
      'De conformidad con el artículo L.221-28 13° del Código de Consumo francés y la Directiva europea 2011/83/UE sobre contenidos y servicios digitales, el cliente solicita expresamente la ejecución inmediata del servicio tras el pago y renuncia expresamente a su derecho de desistimiento de 14 días.',
    cgv_section5_title: '5. Responsabilidad y Advertencia sobre la IA',
    cgv_section5_desc:
      'Life-Track proporciona análisis basados en Inteligencia Artificial. Esta información se ofrece exclusivamente a título orientativo y no constituye asesoramiento financiero, fiscal, jurídico o contable. El usuario es el único responsable de sus decisiones financieras.',
    cgv_section5_sub:
      'El editor no se responsabiliza de los daños directos o indirectos derivados de la interpretación de los análisis de la IA.',
    cgv_section6_title: '6. Datos personales y Privacidad (RGPD)',
    cgv_section6_desc:
      'Sus datos se tratan con estricto cumplimiento del RGPD. Están encriptados (AES-256) y nunca se venden. Tiene derecho permanente de acceso, rectificación y supresión de sus datos.',
    cgv_section7_title: '7. Ley aplicable y Jurisdicción competente',
    cgv_section7_desc:
      'Las presentes condiciones se rigen exclusivamente por la legislación francesa. A falta de acuerdo amistoso, cualquier litigio se someterá a los tribunaux franceses competentes.',

    // Legal Notices
    legal_title: 'Aviso Legal',
    legal_back: 'Volver',
    legal_precedence_badge: 'Información Legal',
    legal_precedence_text:
      'Este servicio está editado en Francia y sujeto a la legislación francesa. La versión en francés del aviso legal es la que prevalece.',
    legal_section1_title: '1. Titular de la aplicación',
    legal_section1_name: 'Denominación / Titular',
    legal_section1_name_val: 'DA SILVA COSTA Léandro José EI',
    legal_section1_address: 'Domicilio social',
    legal_section1_address_val: '3 B Rue de Bailly - 76190 Yvetot, Francia',
    legal_section1_siret: 'Registro / SIRET',
    legal_section1_siret_val: 'En trámite de registro / [PENDIENTE]',
    legal_section1_email: 'Contacto por correo electrónico',
    legal_section1_email_val: 'leandro.dasilva@bbox.fr',
    legal_section1_dir: 'Director de publicación',
    legal_section1_dir_val: 'DA SILVA COSTA Léandro José',
    legal_section2_title: '2. Alojamiento web',
    legal_section2_host: 'Proveedor de alojamiento',
    legal_section2_host_val: 'Vercel Inc.',
    legal_section2_host_address: 'Dirección del alojamiento',
    legal_section2_host_address_val:
      '440 N Barranca Ave #4133, Covina, CA 91723, Estados Unidos',
    legal_section2_host_site: 'Sitio web del alojamiento',
    legal_section3_title: '3. Propiedad intelectual',
    legal_section3_desc:
      'La marca Life-Track, los logotipos, el diseño gráfico, los algoritmos y todo el contenido de la aplicación están protegidos por derechos de autor y propiedad intelectual. Queda prohibida cualquier reproducción no autorizada.',
    legal_section4_title: '4. Ley aplicable y Jurisdicción',
    legal_section4_desc:
      'El presente aviso legal se rige por la legislación francesa. Cualquier litigio se someterá a los tribunales franceses competentes.',

    // Privacidad
    privacy_title: 'Política de Privacidad y RGPD',
    privacy_back: 'Volver',
    privacy_legal_precedence_badge: 'Información Legal',
    privacy_legal_precedence_text:
      'Esta política de protección de datos cumple con el Reglamento General de Protección de Datos (RGPD). En caso de litigio, prevalece la versión francesa.',
    privacy_sec1_title: '1. Responsable del Tratamiento',
    privacy_sec1_desc:
      'La protección de su privacidad es una prioridad absoluta. Sus datos personales se procesan de conformidad con el RGPD (Reglamento UE 2016/679).',
    privacy_sec1_resp_label: 'Responsable',
    privacy_sec1_resp_val: 'DA SILVA COSTA Léandro José EI',
    privacy_sec1_contact_label: 'Contacto de Privacidad',
    privacy_sec2_title: '2. Datos Recopilados y Anonimización',
    privacy_sec2_desc:
      'Aplicamos el principio de minimización de datos (Art. 5 RGPD): solo se procesan los datos estrictamente necesarios para su gestión presupuestaria.',
    privacy_sec2_item1_title: 'Identidad y Acceso',
    privacy_sec2_item1_desc:
      'Correo electrónico y contraseña con cifrado seguro. Sus credenciales nunca se comparten con terceros.',
    privacy_sec2_item2_title: 'Gastos y Presupuestos',
    privacy_sec2_item2_desc:
      'Importes, categorías, fechas y conceptos. Estos datos se almacenan en entornos aislados y seguros.',
    privacy_sec2_item3_title: 'Análisis de IA (Gemini Flash)',
    privacy_sec2_item3_desc:
      'Los cálculos de optimización se realizan sobre datos estrictamente anonimizados (sin identidades). La IA no almacena datos de entrenamiento.',
    privacy_sec2_item4_title: 'Sincronización Bancaria (Plaid)',
    privacy_sec2_item4_desc:
      'Sus credenciales bancarias nunca tocan nuestros servidores. Plaid opera en modo solo lectura seguro (normativa europea PSD2).',
    privacy_sec3_title: '3. Seguridad y Proveedores Certificados',
    privacy_sec3_desc:
      'Todas las comunicaciones están cifradas de extremo a extremo (TLS/SSL, AES-256). NUNCA venderemos sus datos financieros a terceros.',
    privacy_sec3_sub1_title: 'Vercel Inc.',
    privacy_sec3_sub1_desc:
      'Alojamiento seguro para la aplicación e infraestructura.',
    privacy_sec3_sub2_title: 'Stripe Inc.',
    privacy_sec3_sub2_desc:
      'Procesamiento de pagos y suscripciones certificado PCI-DSS.',
    privacy_sec3_sub3_title: 'Plaid Inc.',
    privacy_sec3_sub3_desc:
      'Agregación bancaria cifrada con estándares bancarios.',
    privacy_sec4_title: '4. Conservación de Datos y Derecho al Olvido',
    privacy_sec4_desc:
      'Sus datos se conservan mientras su cuenta permanezca activa. Conforme al derecho de supresión (Art. 17 RGPD), puede eliminar definitivamente todos sus datos desde Ajustes.',
    privacy_sec5_title: '5. Sus Derechos y Autoridades (CNIL)',
    privacy_sec5_desc:
      'En virtud de los artículos 15 a 22 del RGPD, tiene derecho a acceder, rectificar, portar y eliminar sus datos personales.',
    privacy_sec5_exercise_label: 'Para ejercer sus derechos',
    privacy_sec5_exercise_val:
      'Escriba a leandro.dasilva@bbox.fr (respuesta garantizada en menos de 30 días).',
    privacy_sec5_cnil_info:
      'En caso de litigio no resuelto, tiene derecho a presentar una reclamación ante la autoridad de protección de datos competente (CNIL - www.cnil.fr).',

    // Cookies & RGPD Consent Banner
    cookies_banner_badge: 'Privacidad y Protección de Datos',
    cookies_banner_title: 'Gestión de cookies y rastreadores',
    cookies_banner_desc:
      'Utilizamos cookies esenciales para la seguridad y el correcto funcionamiento de Life-Track. Con su consentimiento, también usamos analítica anónima para mejorar el servicio.',
    cookies_accept_all: 'Aceptar todo',
    cookies_reject_all: 'Rechazar no esenciales',
    cookies_customize: 'Personalizar',
    cookies_modal_title: 'Preferencias de cookies',
    cookies_modal_subtitle:
      'Gestione sus preferencias. Sus opciones se guardan y pueden modificarse en cualquier momento.',
    cookies_essential_title: 'Cookies esenciales y de seguridad',
    cookies_essential_badge: 'Siempre activo',
    cookies_essential_desc:
      'Imprescindibles para inicio de sesión seguro, protección anti-CSRF e idioma/moneda.',
    cookies_analytics_title: 'Medición de audiencia y rendimiento',
    cookies_analytics_desc:
      'Estadísticas anónimas para optimizar la velocidad y usabilidad de la plataforma.',
    cookies_preferences_title: 'Personalización de la experiencia',
    cookies_preferences_desc:
      'Memorizan filtros avanzados y configuración de visualización del panel.',
    cookies_save_selection: 'Guardar preferencias',
    cookies_policy_link: 'Consultar Política de Privacidad',
    cookies_footer_btn: 'Cookies',

    // Common
    cancel: 'Cancelar',
    save: 'Guardar',
    loading: 'Cargando...',
    success: 'Éxito',
    error: 'Ocurrió un error',

    burn_rate_title: 'Ritmo de gasto',
    daily_average: 'Promedio diario',
    projected_month_end: 'Proyección fin de mes',
    budget_limit: 'Límite presupuestario',
    projected_savings: 'Ahorro estimado',
    days_remaining: '{days} días restantes',
    monthly_trend_title: 'Tendencia mensual comparativa',
    current_month: 'Mes actual',
    previous_month: 'Mes anterior',
    budget_rule_title: 'Regla 50 / 30 / 20',
    budget_needs: 'Necesidades (50%)',
    budget_wants: 'Deseos (30%)',
    budget_savings: 'Ahorro (20%)',
    target_label: 'Objetivo',
    // Gastos recurrentes y eliminación
    recurring: 'Recurrente',
    recurring_expense_label:
      'Gasto mensual recurrente (Alquiler, Suscripción, etc.)',
    delete_expense_title: '¿Eliminar « {title} »?',
    delete_expense_desc:
      'Esta acción es irreversible y eliminará el gasto de su historial.',
    delete_recurring_desc:
      'Atención: este gasto está marcado como recurrente mensual. Eliminarlo lo borrará de su historial y detendrá su renovación automática.',
    confirm_delete: 'Confirmar eliminación',
    deleting: 'Eliminando...',

    period_current_month: 'Este mes',
    period_last_30_days: 'Últimos 30 días',
    period_last_month: 'Mes anterior',

    paywall_badge: 'Función Premium',
    paywall_title: 'Desbloquea tus Análisis Avanzados',
    paywall_desc:
      'Toma el control total de tus finanzas con herramientas de previsión avanzadas.',
    paywall_feature_burn_rate:
      'Curvas comparativas y seguimiento de tu ritmo de gasto',
    paywall_feature_split:
      'Distribución 50/30/20 para equilibrar necesidades, deseos y ahorros',
    paywall_feature_forecast:
      'Previsiones de fin de mes para anticipar y evitar descubiertos',
    paywall_back_dashboard: 'Volver al Panel',
    paywall_cta: 'Mejorar a Life-Track Pro',
    close: 'Cerrar',

    bank_sync_manual_warning: 'Banco conectado: los pagos con tarjeta se importan automáticamente. Introduce aquí solo efectivo u otras cuentas.',
  },

  pt: {
    // Header & Layout
    secure_space: 'Espaço seguro',
    pro_badge: 'PRO',

    // Sidebar
    nav_dashboard: 'Painel principal',
    nav_analytics: 'Análises',
    nav_pricing: 'Subscrição',
    nav_settings: 'Definições',
    nav_logout: 'Sair',
    nav_support: 'Suporte',
    bank_sync: 'Sincro Bancária',
    sync_active: 'Banco Conectado',
    sync_inactive: 'Conectar banco',
    plaid_tooltip: 'Ligação 100% segura via Plaid (Apenas leitura)',

    // Dashboard Page
    dashboard_title: 'Resumo Financeiro',
    dashboard_subtitle: 'Acompanhe as suas despesas e otimize o seu orçamento',
    dashboard_header_title: 'Painel Principal',
    dashboard_header_subtitle: 'Acompanhe as suas despesas e subscrições.',
    add_expense: 'Adicionar despesa',
    export_csv: 'Exportar para CSV',

    // Welcome State
    welcome_title: 'Bem-vindo ao Life-Track',
    welcome_desc:
      'O seu painel principal está pronto. Comece por adicionar as suas primeiras despesas para que a IA possa analisar o seu orçamento.',
    bank_sync_pro: 'Sincro bancária (Pro)',

    // Stats Cards & Dashboard
    total_spent: 'Despesas este mês',
    monthly_budget: 'Orçamento mensal',
    daily_avg: 'Média diária',
    projected_end: 'Projeção fim do mês',
    vs_last_month: 'em relação ao mês passado',
    remaining: 'restante',
    spent_30d: 'Gastos (30D)',
    pro_analytics: 'Análises Pro',
    visualize_expenses: 'Visualize as suas despesas e subscrições em detalhe.',
    upgrade_premium_btn: 'Adquirir Premium',

    // Charts & Analytics & Insights
    spending_evolution: 'Evolução de despesas',
    category_breakdown: 'Distribuição por categoria',
    recent_transactions: 'Últimas transações',
    no_transactions: 'Nenhuma transação registada',
    compare_offers: 'Comparar ofertas',
    check_error: 'Verificar erro',
    learn_more: 'Saber mais',
    activity_30d: 'Atividade (30D)',
    breakdown_title: 'Distribuição',
    by_category: 'Por categoria de despesas',

    // AI & Advice
    ai_advisor_title: 'Conselheiro Financeiro IA',
    ai_advisor_badge: 'INTELIGÊNCIA ARTIFICIAL',
    ai_advisor_placeholder: 'Analise as minhas despesas deste mês...',
    ai_assistant_title: 'Assistente IA',
    ready_status: 'Pronto',
    data_progress: 'Dados',
    analyzing_transactions: 'A analisar as suas transações...',
    calculating_savings: 'A calcular poupanças potenciais via Gemini Flash',
    analysis_complete: 'Análise concluída!',
    analysis_complete_desc:
      'As suas novas dicas de poupança estão disponíveis abaixo.',
    info_label: 'Informação',
    ai_ready_desc:
      'A IA está pronta para identificar poupanças nos seus contratos.',
    add_more_expenses_desc:
      'Adicione mais algumas despesas para uma análise precisa.',
    calculating_btn: 'A calcular...',
    activate_pro_coach: 'Ativar Coach Pro',
    launch_ai_audit: 'Iniciar Auditoria IA',
    ai_disclaimer:
      'Recomendações geradas por IA apenas para fins informativos. Não constitui aconselhamento financeiro personalizado.',

    // Actions & Buttons & Forms
    expense_btn: 'Despesa',
    add_expense_dialog_title: 'Adicionar uma despesa',
    add_expense_dialog_desc:
      'Preencha os detalhes abaixo. Clique em guardar quando terminar.',
    edit_expense: 'Editar despesa',
    new_expense: 'Nova despesa',
    description: 'Descrição',
    amount: 'Valor (€)',
    category: 'Categoria',
    choose_category: 'Escolher uma categoria',
    cat_housing: 'Habitação',
    cat_energy: 'Energia',
    cat_food: 'Alimentação',
    cat_transport: 'Transporte',
    cat_subscriptions: 'Subscrições',
    cat_leisure: 'Lazer',
    cat_health: 'Saúde',
    cat_other: 'Outro',
    saving: 'A guardar...',
    edit: 'Editar',
    delete: 'Eliminar',
    expense_deleted: 'Despesa eliminada',
    expense_added: 'Despesa adicionada com sucesso!',
    expense_updated: 'Despesa atualizada com sucesso!',
    history_title: 'Histórico',
    no_data: 'Sem dados',
    exporting_btn: 'A calcular...',
    export_csv_btn: 'Exportar (CSV)',
    sync_btn: 'Sincronizar',
    syncing_btn: 'A sincronizar...',
    disconnect_btn: 'Desconectar',
    disconnecting_btn: 'A desligar...',

    // Settings Page
    settings_title: 'Definições da conta',
    settings_subtitle: 'Gerencie a sua segurança e preferências',
    profile: 'Perfil',
    profile_name: 'Nome',
    profile_email: 'Email',
    security_title: 'Segurança da conta',
    security: 'Segurança',
    two_factor_title: 'Autenticação de dois fatores (2FA)',
    two_factor_desc: 'Proteja a sua conta com um código enviado por e-mail',
    two_factor_code_email: 'Código de segurança enviado por e-mail.',
    enabled: 'Ativado',
    disabled: 'Desativado',
    two_factor_enabled_toast: '2FA ativado',
    two_factor_disabled_toast: '2FA desativado',
    two_factor_error_toast: 'Erro ao modificar',
    change_password_title: 'Alterar palavra-passe',
    change_password_desc:
      'Atualize a sua palavra-passe para proteger a sua conta',
    current_password: 'Palavra-passe atual',
    current_password_placeholder: '••••••••',
    new_password: 'Nova palavra-passe',
    new_password_placeholder: 'Mínimo 8 caracteres',
    confirm_password: 'Confirmar nova palavra-passe',
    confirm_password_placeholder: '••••••••',
    change_password_btn: 'Atualizar palavra-passe',
    updating_password: 'A atualizar...',
    password_changed_success: 'Palavra-passe atualizada com sucesso!',
    password_mismatch: 'As palavras-passe não coincidem',
    password_invalid_length: 'A palavra-passe deve ter pelo menos 8 caracteres',
    current_password_incorrect: 'A palavra-passe atual está incorreta',
    danger_zone_title: 'Zona de perigo',
    danger_zone_desc: 'Ações irreversíveis na sua conta',
    delete_account_title: 'Eliminar a minha conta',
    delete_account_desc:
      'Elimina permanentemente a sua conta e todos os seus dados',
    delete_account_warning:
      'Esta ação é irreversível. Todas as suas despesas, auditorias de IA e ligações bancárias serão definitivamente eliminadas.',
    delete_account_btn: 'Eliminar a minha conta',
    delete_account_confirm_title: 'Tem a certeza absoluta?',
    delete_account_confirm_desc:
      'Por favor, digite "ELIMINAR" abaixo para confirmar a eliminação definitiva.',
    delete_account_confirm_input_placeholder: 'Digite ELIMINAR para confirmar',
    delete_account_confirm_keyword: 'ELIMINAR',
    deleting_account: 'A eliminar...',
    delete_account_success: 'A sua conta foi eliminada com sucesso.',
    language_title: 'Idioma e Moeda',
    language_desc: 'Escolha o seu idioma e moeda de exibição preferidos',
    language_select_label: 'Selecionar idioma',
    currency_select_label: 'Selecionar moeda',
    contact_modal_title: 'Contactar apoio',
    contact_email_placeholder: 'O seu endereço de email',
    contact_subject_placeholder: 'Assunto da sua mensagem',
    contact_message_placeholder: 'Como podemos ajudar?',
    contact_send_btn: 'Enviar mensagem',
    contact_success_toast: 'Mensagem enviada!',
    contact_error_toast: 'Falha ao enviar.',

    // Pricing Page
    pricing_title: 'Passe para o nível seguinte',
    pricing_subtitle: 'Desbloqueie todo o potencial da sua gestão financeira',
    plan_free: 'Plano Gratuito',
    plan_pro: 'Plano Premium',
    price_pro: '9,99 €',
    per_month: '/ mês',
    subscribe_button: 'Subscrever agora',
    current_plan: 'O seu plano atual',
    pro_member: 'Membro Pro',
    subscription_active: 'A sua subscrição está ativa',
    active_desc:
      'Atualmente desfruta de todas as funcionalidades ilimitadas do Life-Track.',
    stripe_portal_desc:
      'Para alterar o seu método de pagamento, consultar faturas ou gerir a sua subscrição, aceda à sua área segura do Stripe.',
    manage_subscription: 'Gerir a minha subscrição',
    monthly: 'Mensal',
    annual: 'Anual',
    monthly_desc: 'Flexibilidade total, mês após mês.',
    annual_desc: 'A melhor escolha para transformar as suas finanças.',
    subscribe_monthly: 'Subscrever por mês',
    subscribe_annual: 'Subscrever por ano',
    unlimited_ai: 'Análises IA ilimitadas',
    detailed_charts: 'Gráficos detalhados',
    export_csv_pdf: 'Exportação CSV/PDF',
    priority_support: 'Suporte prioritário',
    best_value: 'Melhor oferta',

    // Premium features list
    feature_bank_sync: 'Sincronização bancária automática e ilimitada',
    feature_ai_advice: 'Conselheiro financeiro IA personalizado',
    feature_unlimited_export:
      'Exportações CSV e relatórios detalhados ilimitados',
    feature_multi_currency: 'Gestão multi-moeda e multi-conta',
    feature_priority_support: 'Apoio ao cliente prioritário 24/7',

    // Landing Page
    landing_hero_title_1: 'O seu dinheiro merecia',
    landing_hero_title_2: 'uma melhor visão',
    landing_hero_subtitle:
      'O Life-Track utiliza IA para analisar os seus hábitos e identificar cada euro que pode poupar',
    landing_hero_cta: 'Começar a poupar',
    landing_login_btn: 'Iniciar sessão',
    landing_trust_title: 'Por que confiar em nós',
    landing_security_title: 'Segurança Bancária',
    landing_security_desc:
      'As suas credenciais nunca passam pelos nossos servidores. Utilizamos encriptação de nível militar (AES-256) para proteger os seus dados.',
    landing_privacy_title: 'Privacidade',
    landing_privacy_desc:
      'Zero revenda de dados. A sua vida financeira é privada e continuará a sê-lo.',
    landing_sovereignty_title: 'Soberania Europeia',
    landing_sovereignty_desc:
      'Todos os seus dados são armazenados em servidores seguros na Europa. Conformidade total com o RGPD para absoluta tranquilidade.',
    landing_faq_title: 'Perguntas frequentes',
    landing_faq_q_sync: 'Como funciona a sincronização com o meu banco?',
    landing_faq_a_sync:
      'O Life-Track utiliza o Plaid, o padrão global de segurança utilizado por milhões de utilizadores. A sua ligação é apenas de leitura: a IA analisa as transações para identificar poupanças, sendo tecnicamente impossível realizar transferências ou alterar as suas contas.',
    landing_faq_q1: 'O Life-Track pode fazer transferências da minha conta?',
    landing_faq_a1:
      'De forma alguma. Utilizamos o Plaid, o padrão mundial de segurança bancária. A sua ligação é apenas de leitura: podemos ver as transações para as analisar, mas é tecnicamente impossível movimentar o seu dinheiro.',
    landing_faq_q2: 'A IA tem acesso à minha identidade real?',
    landing_faq_a2:
      'Não. Antes de serem analisados pelo Gemini, os seus dados são anonimizados. A IA vê valores e descrições (ex: Starbucks 5€), mas nunca o seu nome, morada ou número de conta.',
    landing_faq_q3: 'Posso cancelar a minha subscrição facilmente?',
    landing_faq_a3:
      'Sim, a qualquer momento e com um clique a partir do seu Painel. Não há fidelização. Após o cancelamento, mantém o acesso Premium até ao final do período pago.',
    landing_footer_rights: 'Todos os direitos reservados.',
    landing_footer_cgv: 'CGV',
    landing_footer_privacy: 'Privacidade',
    landing_footer_legal: 'Aviso Legal',
    nav_cgv: 'CGV',
    nav_privacy: 'Privacidade',
    nav_mentions_legales: 'Aviso Legal',

    // Authentication
    auth_login_title: 'Iniciar sessão',
    auth_login_desc: 'Aceda ao seu espaço Life-Track',
    auth_registered_success: 'Conta criada! Inicie sessão agora.',
    auth_email_label: 'Email',
    auth_email_placeholder: 'nome@exemplo.com',
    auth_password_label: 'Palavra-passe',
    auth_password_min_label: 'Palavra-passe (mín. 8 car.)',
    auth_forgot_password: 'Esqueceu?',
    auth_hide_password: 'Ocultar palavra-passe',
    auth_show_password: 'Mostrar palavra-passe',
    auth_login_btn: 'Iniciar sessão',
    auth_processing: 'A processar...',
    auth_verify_code_btn: 'Verificar código',
    auth_new_to_app: 'Novo no Life-Track?',
    auth_create_account: 'Criar uma conta',
    auth_back_home: 'Voltar ao início',
    auth_2fa_verification_title: 'Verificação',
    auth_2fa_verification_desc: 'Introduza o código recebido por email.',
    auth_security_code: 'Código de segurança',
    auth_verifying_code: 'A verificar...',
    auth_code_sent_toast: 'Um código de segurança foi enviado por email.',
    auth_register_title: 'Criar uma conta',
    auth_register_desc:
      'Introduza as suas informações para se juntar ao Life-Track',
    auth_name_label: 'Nome completo',
    auth_name_placeholder: 'João Silva',
    auth_register_btn: 'Registar',
    auth_creating_account: 'A criar conta...',
    auth_already_have_account: 'Já tem uma conta?',
    auth_reset_title: 'Esqueceu a palavra-passe?',
    auth_reset_desc: 'Introduza o seu email para receber um link de reposição.',
    auth_send_link_btn: 'Enviar link',
    auth_sending: 'A enviar...',
    auth_back_to_login: 'Voltar ao início de sessão',
    auth_new_password_title: 'Nova palavra-passe',
    auth_new_password_desc: 'Escolha a sua nova palavra-passe segura.',
    auth_save_password_btn: 'Guardar palavra-passe',
    auth_updating: 'A atualizar...',

    // Terms waiver & CGV
    pricing_terms_agreement:
      'Aceito os Termos e Condições e solicito o fornecimento imediato do serviço digital. Em conformidade com a regulamentação do consumidor (Diretiva 2011/83/UE), renuncio expressamente ao meu direito de livre resolução de 14 dias para aceder de imediato às funcionalidades Premium.',
    cgv_title: 'Termos e Condições Gerais de Venda (CGV)',
    cgv_back: 'Voltar',
    cgv_legal_precedence_badge: 'Aviso Legal',
    cgv_legal_precedence_text:
      'Os presentes Termos e Condições Gerais são regidos pela legislação francesa. A versão em língua francesa constitui a versão contratual oficial e prevalece sobre qualquer tradução em caso de discrepância ou litígio.',
    cgv_section1_title: '1. Objeto',
    cgv_section1_desc:
      'As presentes CGV regulam a subscrição dos planos «Premium» da aplicação Life-Track, editada por DA SILVA COSTA Léandro José EI.',
    cgv_section2_title: '2. Serviços e Funcionalidades',
    cgv_section2_desc:
      'A subscrição Premium concede acesso a análises financeiras por Inteligência Artificial (Gemini), sincronização bancária automática e segura (Plaid), gráficos avançados, exportações ilimitadas e suporte prioritário.',
    cgv_section3_title: '3. Tarifas e Pagamento',
    cgv_section3_desc:
      'O valor é de 9,99 € c/ IVA por mês (sem fidelização) ou 99,00 € c/ IVA por ano. O processamento de pagamentos é seguro e certificado PCI-DSS através do Stripe.',
    cgv_section4_title: '4. Direito de livre resolução e Renúncia expressa',
    cgv_section4_desc:
      'De acordo com o artigo L.221-28 13° do Código do Consumo francês e a Diretiva europeia 2011/83/UE sobre conteúdos e serviços digitais, o cliente solicita expressamente a execução imediata do serviço após o pagamento e renuncia expressamente ao seu direito de livre resolução de 14 dias para aceder instantaneamente a todas as ferramentas e IA.',
    cgv_section5_title: '5. Responsabilidade e Isenção de IA',
    cgv_section5_desc:
      'O Life-Track fornece análises geradas por Inteligência Artificial a título meramente informativo. Não constituem aconselhamento financeiro, fiscal, jurídico ou contabilístico. O utilizador permanece o único responsável pelas suas decisões.',
    cgv_section5_sub:
      'O editor declina qualquer responsabilidade por eventuais perdas diretas ou indiretas decorrentes da interpretação das análises da IA.',
    cgv_section6_title: '6. Proteção de Dados Pessoais (RGPD)',
    cgv_section6_desc:
      'Os seus dados são tratados em estrita conformidade com o RGPD. São encriptados (AES-256) e nunca são vendidos. Tem total direito de acesso, retificação e eliminação.',
    cgv_section7_title: '7. Legislação Aplicável e Jurisdição Competente',
    cgv_section7_desc:
      'As presentes condições são regidas exclusivamente pela legislação francesa. Na falta de resolução amigável, qualquer litígio será submetido aos tribunais franceses competentes.',

    // Legal Notices
    legal_title: 'Aviso Legal',
    legal_back: 'Volver',
    legal_precedence_badge: 'Informação Jurídica',
    legal_precedence_text:
      'Este serviço é editado em França e está sujeito à legislação francesa. A versão em língua francesa do aviso legal prevalece.',
    legal_section1_title: '1. Titular da aplicação',
    legal_section1_name: 'Denominação / Titular',
    legal_section1_name_val: 'DA SILVA COSTA Léandro José EI',
    legal_section1_address: 'Sede social',
    legal_section1_address_val: '3 B Rue de Bailly - 76190 Yvetot, França',
    legal_section1_siret: 'Registo / SIRET',
    legal_section1_siret_val: 'Em processo de registo / [PENDENTE]',
    legal_section1_email: 'Contacto por email',
    legal_section1_email_val: 'leandro.dasilva@bbox.fr',
    legal_section1_dir: 'Diretor de publicação',
    legal_section1_dir_val: 'DA SILVA COSTA Léandro José',
    legal_section2_title: '2. Alojamento web',
    legal_section2_host: 'Alojamento principal',
    legal_section2_host_val: 'Vercel Inc.',
    legal_section2_host_address: 'Endereço do alojamento',
    legal_section2_host_address_val:
      '440 N Barranca Ave #4133, Covina, CA 91723, Estados Unidos',
    legal_section2_host_site: 'Website do alojamento',
    legal_section3_title: '3. Propriedade intelectual',
    legal_section3_desc:
      'A marca Life-Track, os logótipos, a identidade visual, os algoritmos e todos os conteúdos estão protegidos por direitos de autor e propriedade intelectual. Qualquer reprodução não autorizada é estritamente proibida.',
    legal_section4_title: '4. Legislação Aplicável e Jurisdição',
    legal_section4_desc:
      'O presente aviso legal é regido pela legislação francesa. Qualquer litígio será submetido aos tribunais franceses competentes.',

    // Privacidade
    privacy_title: 'Política de Privacidade e RGPD',
    privacy_back: 'Voltar',
    privacy_legal_precedence_badge: 'Informação Legal',
    privacy_legal_precedence_text:
      'Esta política de proteção de dados está em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD). Em caso de litígio, prevalece a versão em francês.',
    privacy_sec1_title: '1. Responsável pelo Tratamento',
    privacy_sec1_desc:
      'A proteção da sua privacidade é uma prioridade absoluta. Os seus dados pessoais são tratados em conformidade com o RGPD (Regulamento UE 2016/679).',
    privacy_sec1_resp_label: 'Responsável',
    privacy_sec1_resp_val: 'DA SILVA COSTA Léandro José EI',
    privacy_sec1_contact_label: 'Contacto de Privacidade',
    privacy_sec2_title: '2. Dados Recolhidos e Anonimização',
    privacy_sec2_desc:
      'Aplicamos o princípio da minimização de dados (Art. 5 RGPD): apenas os dados estritamente necessários para a gestão orçamental são tratados.',
    privacy_sec2_item1_title: 'Identidade e Acesso',
    privacy_sec2_item1_desc:
      'Endereço de email e palavra-passe com hash criptográfico. As suas credenciais nunca são partilhadas com terceiros.',
    privacy_sec2_item2_title: 'Despesas e Orçamentos',
    privacy_sec2_item2_desc:
      'Montantes, categorias, datas e descrições. Estes dados são armazenados em ambientes isolados e seguros.',
    privacy_sec2_item3_title: 'Análise de IA (Gemini Flash)',
    privacy_sec2_item3_desc:
      'Os cálculos de otimização são realizados em dados estritamente anonimizados (sem identidades). A IA não armazena dados para treino.',
    privacy_sec2_item4_title: 'Sincronização Bancária (Plaid)',
    privacy_sec2_item4_desc:
      'As suas credenciais bancárias nunca passam pelos nossos servidores. O Plaid opera em modo de leitura seguro (norma europeia DSP2).',
    privacy_sec3_title: '3. Segurança e Subcontratantes Certificados',
    privacy_sec3_desc:
      'Todas as comunicações são encriptadas de ponta a ponta (TLS/SSL, AES-256). NUNCA venderemos os seus dados financeiros a terceiros.',
    privacy_sec3_sub1_title: 'Vercel Inc.',
    privacy_sec3_sub1_desc:
      'Alojamento seguro para a aplicação e infraestrutura.',
    privacy_sec3_sub2_title: 'Stripe Inc.',
    privacy_sec3_sub2_desc:
      'Processamento de pagamentos e subscrições certificado PCI-DSS.',
    privacy_sec3_sub3_title: 'Plaid Inc.',
    privacy_sec3_sub3_desc: 'Agregação bancária encriptada de padrão bancário.',
    privacy_sec4_title: '4. Conservação de Dados e Direito ao Esquecimento',
    privacy_sec4_desc:
      'Os seus dados são mantidos enquanto a sua conta permanecer ativa. Sob o direito ao apagamento (Art. 17 RGPD), pode eliminar definitivamente todos os seus dados nas Definições.',
    privacy_sec5_title: '5. Os Seus Direitos e Contacto (CNIL)',
    privacy_sec5_desc:
      'Nos termos dos artigos 15 a 22 do RGPD, tem o direito de aceder, retificar, transferir e eliminar os seus dados pessoais.',
    privacy_sec5_exercise_label: 'Para exercer os seus direitos',
    privacy_sec5_exercise_val:
      'Envie um email para leandro.dasilva@bbox.fr (resposta garantida em até 30 dias).',
    privacy_sec5_cnil_info:
      'Em caso de litígio não resolvido, tem o direito de apresentar uma reclamação junto da autoridade de proteção de dados competente (CNIL - www.cnil.fr).',

    // Cookies & RGPD Consent Banner
    cookies_banner_badge: 'Privacidade e Proteção de Dados',
    cookies_banner_title: 'Gestão de cookies e rastreadores',
    cookies_banner_desc:
      'Utilizamos cookies essenciais para garantir a segurança e o funcionamento de Life-Track. Com o seu consentimento, usamos análises anónimas para melhorar o serviço.',
    cookies_accept_all: 'Aceitar tudo',
    cookies_reject_all: 'Rejeitar não essenciais',
    cookies_customize: 'Personalizar',
    cookies_modal_title: 'Preferências de cookies',
    cookies_modal_subtitle:
      'Faça a gestão dos rastreadores. As suas opções são guardadas e podem ser alteradas a qualquer momento.',
    cookies_essential_title: 'Cookies essenciais e de segurança',
    cookies_essential_badge: 'Sempre ativo',
    cookies_essential_desc:
      'Indispensáveis para sessão segura, proteção anti-CSRF e retenção de idioma/moeda.',
    cookies_analytics_title: 'Medição de audiência e desempenho',
    cookies_analytics_desc:
      'Estatísticas anónimas para otimizar o desempenho e ergonomia da aplicação.',
    cookies_preferences_title: 'Personalização da experiência',
    cookies_preferences_desc:
      'Memoriza filtros avançados e opções de visualização do painel.',
    cookies_save_selection: 'Guardar opções',
    cookies_policy_link: 'Consultar Política de Privacidade',
    cookies_footer_btn: 'Cookies',

    // Common
    cancel: 'Cancelar',
    save: 'Guardar',
    loading: 'A carregar...',
    success: 'Sucesso',
    error: 'Ocorreu um erro',

    burn_rate_title: 'Ritmo de gastos',
    daily_average: 'Média diária',
    projected_month_end: 'Projeção fim do mês',
    budget_limit: 'Teto orçamentário',
    projected_savings: 'Poupança estimada',
    days_remaining: '{days} dias restantes',
    monthly_trend_title: 'Tendência comparativa mensal',
    current_month: 'Mês atual',
    previous_month: 'Mês anterior',
    budget_rule_title: 'Regra 50 / 30 / 20',
    budget_needs: 'Necessidades (50%)',
    budget_wants: 'Desejos (30%)',
    budget_savings: 'Poupança (20%)',
    target_label: 'Meta',
    // Despesas recorrentes e exclusão
    recurring: 'Recorrente',
    recurring_expense_label:
      'Despesa mensal recorrente (Aluguel, Assinatura, etc.)',
    delete_expense_title: 'Excluir "{title}"?',
    delete_expense_desc:
      'Esta ação é irreversível e removerá a despesa do seu histórico.',
    delete_recurring_desc:
      'Atenção: esta despesa está marcada como recorrente mensal. A sua eliminação irá removê-la do seu histórico e interromper a sua renovação automática.',
    confirm_delete: 'Confirmar eliminação',
    deleting: 'A eliminar...',

    period_current_month: 'Este mês',
    period_last_30_days: 'Últimos 30 dias',
    period_last_month: 'Mês anterior',

    paywall_badge: 'Funcionalidade Premium',
    paywall_title: 'Desbloqueie as suas Análises Avançadas',
    paywall_desc:
      'Assuma o controlo total das suas finanças com ferramentas avançadas de previsão.',
    paywall_feature_burn_rate:
      'Curvas comparativas e acompanhamento do seu ritmo de gastos',
    paywall_feature_split:
      'Divisão 50/30/20 para equilibrar necessidades, desejos e poupança',
    paywall_feature_forecast:
      'Previsões de fim de mês para antecipar e evitar saldos negativos',
    paywall_back_dashboard: 'Voltar ao Painel',
    paywall_cta: 'Mudar para Life-Track Pro',
    close: 'Fechar',

    bank_sync_manual_warning: 'Banco conectado: os pagamentos com cartão são importados automaticamente. Insira aqui apenas dinheiro ou outras contas.',
  },
} as const;

export type TranslationKey = keyof typeof translations.fr;
