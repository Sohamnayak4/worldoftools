import type { LocaleContent } from "../types";

const content: LocaleContent = {
  home: {
    title: "worldof.tools: outils gratuits pour vos fichiers, dans votre navigateur",
    metaDescription:
      "Outils gratuits pour compresser, convertir et redimensionner vidéos, images, audio et PDF. Tout fonctionne dans votre navigateur. Vos fichiers ne quittent jamais votre appareil.",
    h1: "Outils gratuits pour vos fichiers, dans votre navigateur",
    intro:
      "Compressez, convertissez et modifiez vidéos, audio, images et PDF. Sans compte, et vos fichiers ne quittent jamais votre appareil.",
  },
  tools: [
    {
      slug: "compress-pdf",
      localSlug: "compresser-pdf",
      primaryKeyword: "compresser pdf",
      secondaryKeywords: [
        "réduire la taille d'un pdf",
        "compresser un pdf scanné",
        "compresseur pdf",
        "alléger un pdf pour l'envoi",
      ],
      title: "Compresser PDF en ligne, gratuit et sans envoi",
      h1: "Compresser PDF",
      blurb: "Idéal pour les scans et les PDF riches en photos",
      metaDescription:
        "Compresser PDF dans votre navigateur, page par page. Idéal pour les scans et les PDF avec photos. Rien n'est envoyé, et la taille est vérifiée.",
      shortAnswer:
        "Pour réduire la taille d'un PDF, choisissez le fichier, sélectionnez Léger, Moyen ou Fort, puis appuyez sur Compresser PDF. Chaque page est enregistrée en image JPEG à plus basse résolution, ce qui réduit fortement les scans. Le texte devient une partie de l'image et ne peut plus être sélectionné.",
      actionLabel: "Compresser PDF",
      howItWorks: [
        "Choisissez le PDF. PDF.js l'ouvre dans votre navigateur.",
        "Choisissez un niveau. Moyen, à 110 DPI, est la valeur par défaut et permet de réduire la taille d'un PDF tout en restant lisible, y compris pour un pdf scanné.",
        "Ce compresseur de PDF dessine chaque page en image JPEG et crée un nouveau PDF aux mêmes dimensions de page.",
        "Si le résultat n'est pas plus petit, par exemple pour un PDF surtout composé de texte, l'outil vous le signale et ne garde rien.",
        "Téléchargez le PDF allégé, par exemple pour l'envoyer par e-mail.",
      ],
      facts: [
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Méthode", value: "Chaque page est redessinée en image JPEG à la résolution choisie" },
        { label: "Niveaux", value: "Léger 150 DPI, Moyen 110 DPI, Fort 72 DPI" },
        { label: "Idéal pour", value: "Compresser un PDF scanné ou un PDF rempli de photos" },
        { label: "Texte", value: "Devient une partie de l'image, donc il ne peut plus être sélectionné, recherché ni copié" },
        { label: "Limite de pages", value: "Jusqu'à 300 pages à la fois" },
        { label: "Taille max des fichiers", value: "200 MB par fichier sur ordinateur, 100 MB par fichier sur téléphone" },
        { label: "Navigateurs", value: "Versions actuelles de Chrome, Edge, Firefox et Safari" },
      ],
      faqs: [
        {
          q: "Comment réduire la taille d'un PDF pour l'envoyer par e-mail ?",
          a: "Choisissez le fichier ici et appuyez sur Compresser PDF. Pour les scans, Moyen ramène en général le fichier nettement sous 25 MB. Vérifiez ensuite la taille par rapport à la limite de votre messagerie.",
        },
        {
          q: "Pourquoi je ne peux pas sélectionner le texte après la compression ?",
          a: "Chaque page est enregistrée en image, ce qui rend les scans beaucoup plus légers. Gardez l'original si vous avez besoin de copier du texte.",
        },
        {
          q: "Pourquoi mon PDF n'a pas rétréci ?",
          a: "Les PDF composés surtout de texte tapé sont déjà compacts. Les transformer en images les rendrait plus lourds, donc l'outil s'arrête et vous le dit.",
        },
        {
          q: "Mon PDF est-il envoyé pour être compressé ?",
          a: "Non. Les pages sont dessinées et enregistrées dans votre navigateur, donc le fichier reste sur votre appareil.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Jusqu'à 200 MB", detail: "Sur ordinateur" },
        { title: "PDF allégé en sortie", detail: "Pages enregistrées en images" },
      ],
      options: {
        level: {
          label: "Compression",
          choices: {
            light: "Léger : 150 DPI, meilleure qualité",
            medium: "Moyen : 110 DPI, équilibré",
            strong: "Fort : 72 DPI, fichier le plus petit",
          },
        },
      },
    },
    {
      slug: "merge-pdf",
      localSlug: "fusionner-pdf",
      primaryKeyword: "fusionner pdf",
      secondaryKeywords: [
        "assembler pdf",
        "combiner pdf",
        "combiner des fichiers pdf",
        "regrouper des pdf dans l'ordre",
      ],
      title: "Fusionner PDF en ligne, dans votre navigateur, sans envoi",
      h1: "Fusionner PDF en un seul fichier",
      blurb: "Jusqu'à 50 PDF dans l'ordre choisi, en merged.pdf",
      metaDescription:
        "Fusionner PDF dans l'ordre choisi. Prenez jusqu'à 50 PDF et téléchargez un fichier nommé merged.pdf. Tout se fait dans votre navigateur, rien n'est envoyé.",
      shortAnswer:
        "Pour fusionner des PDF en un seul fichier, choisissez deux PDF ou plus, mettez-les dans l'ordre, puis appuyez sur Fusionner les PDF. Vous téléchargez un fichier nommé merged.pdf.",
      actionLabel: "Fusionner les PDF",
      howItWorks: [
        "Choisissez deux PDF ou plus, jusqu'à 50 au total. Ils apparaissent dans une liste.",
        "Utilisez Monter et Descendre pour régler l'ordre, ou Retirer pour enlever un fichier de la liste.",
        "Appuyez sur Ajouter d'autres fichiers si vous voulez ajouter un PDF.",
        "Appuyez sur Fusionner les PDF pour combiner les PDF. Les pages sont jointes dans l'ordre de la liste.",
        "Téléchargez merged.pdf.",
      ],
      facts: [
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Entrée", value: "Deux PDF ou plus, jusqu'à 50" },
        { label: "Sortie", value: "Un PDF nommé merged.pdf" },
        { label: "Qualité", value: "Les pages sont copiées telles quelles, non redessinées, donc le texte reste sélectionnable et la qualité ne change pas" },
        { label: "Non conservé", value: "Les signets. Les champs de formulaire remplissables peuvent ne pas fonctionner dans le fichier fusionné" },
        { label: "Fichiers verrouillés", value: "Un PDF protégé par mot de passe doit être déverrouillé avant d'être fusionné. L'outil indique le fichier verrouillé" },
        { label: "Taille max des fichiers", value: "200 MB par fichier sur ordinateur, 100 MB par fichier sur téléphone" },
        { label: "Navigateurs", value: "Versions actuelles de Chrome, Edge, Firefox et Safari" },
      ],
      faqs: [
        {
          q: "Comment combiner deux fichiers PDF en un seul ?",
          a: "Choisissez les deux PDF, mettez-les dans l'ordre avec Monter et Descendre, puis appuyez sur Fusionner les PDF. Vous téléchargez un seul fichier nommé merged.pdf.",
        },
        {
          q: "La fusion de PDF réduit-elle la qualité ?",
          a: "Non. Les pages sont copiées telles quelles et non redessinées, donc le texte reste sélectionnable et la qualité ne change pas.",
        },
        {
          q: "Puis-je changer l'ordre des pages ?",
          a: "Oui. Les pages sont jointes dans l'ordre de la liste. Utilisez Monter et Descendre pour placer un fichier avant ou après un autre.",
        },
        {
          q: "Pourquoi mon PDF ne veut-il pas fusionner ?",
          a: "Un PDF protégé par mot de passe doit être déverrouillé avant la fusion. L'outil vous indique quel fichier est verrouillé.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Jusqu'à 200 MB", detail: "Par fichier, sur ordinateur" },
        { title: "Un PDF en sortie", detail: "Pages copiées telles quelles" },
      ],
    },
    {
      slug: "pdf-to-jpg",
      localSlug: "pdf-en-jpg",
      primaryKeyword: "pdf en jpg",
      secondaryKeywords: [
        "convertir pdf en image",
        "convertir des pages pdf en images",
        "enregistrer un pdf en jpeg",
        "page pdf en jpeg",
      ],
      title: "Convertisseur PDF en JPG, fait dans votre navigateur",
      h1: "Convertir PDF en JPG",
      blurb: "72, 150 ou 300 DPI, jusqu'à 100 pages à la fois",
      metaDescription:
        "Convertissez un PDF en JPG, une image par page, à 72, 150 ou 300 DPI. Choisissez les pages, jusqu'à 100 à la fois. Tout se fait dans votre navigateur.",
      shortAnswer:
        "Pour convertir un PDF en JPG, enregistrer un PDF en JPEG ou transformer une page PDF en image, choisissez le fichier, sélectionnez 72, 150 ou 300 DPI, puis appuyez sur Convertir en JPG. Une page donne un JPG, et plusieurs pages donnent un fichier ZIP.",
      actionLabel: "Convertir en JPG",
      howItWorks: [
        "Choisissez un PDF. PDF.js, le lecteur PDF créé par Mozilla, l'ouvre dans votre navigateur.",
        "Choisissez une résolution : 72 DPI pour un petit fichier, 150 DPI pour un rendu net à l'écran, ou 300 DPI pour l'impression.",
        "Laissez Pages vide pour toutes les pages, ou tapez des pages comme 1-3, 5.",
        "Pour convertir les pages PDF en images, appuyez sur Convertir en JPG. Un résultat d'une page se télécharge en JPG, et plusieurs pages se téléchargent dans un fichier ZIP.",
      ],
      facts: [
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Résolution", value: "72 DPI pour un petit fichier, 150 DPI pour un rendu net à l'écran (par défaut), ou 300 DPI pour l'impression" },
        { label: "Sortie", value: "Un JPG pour un résultat d'une page, ou un fichier ZIP avec des noms comme page-001.jpg pour plusieurs pages" },
        { label: "Limite de pages", value: "Jusqu'à 100 pages à la fois" },
        { label: "Fond", value: "Les pages ont un fond blanc, et les JPG sont enregistrés à la qualité 90" },
        { label: "Grandes pages", value: "Les très grandes pages sont réduites pour rester sous environ 16 millions de pixels" },
        { label: "Texte", value: "Le texte du JPG fait partie de l'image, donc il ne peut plus être sélectionné ni recherché" },
        { label: "Mots de passe", value: "Les PDF protégés par mot de passe ne sont pas pris en charge" },
        { label: "Taille max des fichiers", value: "200 MB par fichier sur ordinateur, 100 MB par fichier sur téléphone" },
        { label: "Navigateurs", value: "Versions actuelles de Chrome, Edge, Firefox et Safari" },
      ],
      faqs: [
        {
          q: "Quelle résolution choisir pour convertir PDF en JPG ?",
          a: "Prenez 150 DPI pour la plupart des pages, car le rendu est net à l'écran. Choisissez 300 DPI si vous comptez imprimer le JPG, ou 72 DPI quand la taille du fichier compte davantage.",
        },
        {
          q: "Comment convertir seulement certaines pages en JPG ?",
          a: "Tapez les pages dans le champ Pages, par exemple 1-3, 5. Laissez-le vide pour convertir toutes les pages.",
        },
        {
          q: "Puis-je convertir un PDF protégé par mot de passe en JPG ?",
          a: "Non. Les PDF protégés par mot de passe ne sont pas pris en charge.",
        },
        {
          q: "Puis-je encore sélectionner le texte dans le JPG ?",
          a: "Non. Le texte du JPG fait partie de l'image, donc il ne peut pas être sélectionné ni recherché.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Jusqu'à 200 MB", detail: "Sur ordinateur" },
        { title: "JPG ou ZIP en sortie", detail: "Une image par page" },
      ],
      options: {
        dpi: {
          label: "Résolution",
          choices: {
            "72": "72 DPI, petit fichier",
            "150": "150 DPI, net à l'écran",
            "300": "300 DPI, pour l'impression",
          },
        },
        pages: {
          label: "Pages",
          hint: "Laissez vide pour toutes les pages, ou tapez des pages comme 1-3, 5.",
          placeholder: "Toutes les pages",
        },
      },
    },
    {
      slug: "image-to-pdf",
      localSlug: "image-en-pdf",
      primaryKeyword: "image en pdf",
      secondaryKeywords: [
        "jpg en pdf",
        "photo en pdf",
        "combiner des images en pdf",
        "png en pdf",
      ],
      title: "Image en PDF en ligne, sans envoi de fichier",
      h1: "Convertir une image en PDF",
      blurb: "Une image par page, en A4, US Letter ou forme de l'image",
      metaDescription:
        "Convertissez une image en PDF, ou plusieurs en un seul PDF, une image par page. Choisissez A4, US Letter ou la forme de l'image. Fait dans votre navigateur.",
      shortAnswer:
        "Pour convertir une image en PDF, comme un JPG, un PNG ou plusieurs photos, choisissez une ou plusieurs images, réglez leur ordre, puis appuyez sur Créer le PDF. Chaque image devient une page, générée dans votre navigateur.",
      actionLabel: "Créer le PDF",
      howItWorks: [
        "Choisissez une image, ou plusieurs pour combiner des images en PDF. Elles apparaissent dans une liste.",
        "Utilisez Monter et Descendre pour régler l'ordre des pages, ou Retirer pour enlever une image de la liste.",
        "Ajoutez d'autres images avec le bouton Ajouter d'autres fichiers si besoin.",
        "Choisissez le format de page : la forme de l'image, A4 ou US Letter.",
        "Appuyez sur Créer le PDF et téléchargez le fichier.",
      ],
      facts: [
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Entrée", value: "JPG, PNG, WebP, HEIC et d'autres formats d'image courants" },
        { label: "Sortie", value: "Un PDF avec une image par page" },
        { label: "Format de page", value: "Même forme que chaque image, A4 ou US Letter" },
        { label: "Mise en page", value: "Sur A4 et US Letter, l'image est centrée avec une marge. Les images larges mettent la page à l'horizontale" },
        { label: "Qualité de l'image", value: "Les images sont enregistrées en JPG à la qualité 90. Les très grandes images sont réduites à 3000 pixels sur le grand côté" },
        { label: "Limite", value: "Jusqu'à 50 images, 50 MB chacune sur ordinateur et 30 MB chacune sur téléphone" },
        { label: "Navigateurs", value: "Chrome et Edge 69 ou plus récent, Firefox 105 ou plus récent, Safari 16.4 ou plus récent" },
      ],
      faqs: [
        {
          q: "Comment mettre plusieurs images dans un seul PDF ?",
          a: "Choisissez les images ensemble, puis mettez-les dans l'ordre avec Monter et Descendre. Appuyez sur Créer le PDF : chaque image devient une page, dans l'ordre affiché.",
        },
        {
          q: "Puis-je changer le format de page ?",
          a: "Oui. Choisissez la forme de l'image, A4 ou US Letter. Sur A4 et US Letter, l'image est centrée avec une marge.",
        },
        {
          q: "Combien d'images puis-je ajouter ?",
          a: "Jusqu'à 50 images. Chaque image peut faire jusqu'à 50 MB sur ordinateur ou 30 MB sur téléphone.",
        },
        {
          q: "Le PDF perd-il en qualité d'image ?",
          a: "Les images sont enregistrées en JPG à la qualité 90 dans le PDF. Les très grandes images sont d'abord réduites à 3000 pixels sur le grand côté.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Jusqu'à 50 MB", detail: "Par fichier, sur ordinateur" },
        { title: "PDF en sortie", detail: "Une image par page" },
      ],
      options: {
        page: {
          label: "Format de page",
          choices: {
            fit: "Même forme que chaque image",
            a4: "A4",
            letter: "US Letter",
          },
        },
      },
    },
    {
      slug: "compress-image",
      localSlug: "compresser-image",
      primaryKeyword: "compresser image",
      secondaryKeywords: [
        "réduire le poids d'une image",
        "compresser photo",
        "compresseur d'images en ligne",
        "réduire la taille d'une photo",
      ],
      title: "Compresser image en ligne à une taille en KB, sans envoi",
      h1: "Compresser image",
      blurb: "Taille en KB au choix, 500 KB par défaut pour le web",
      metaDescription:
        "Compresser image dans votre navigateur à 500 KB ou à la taille voulue. La qualité baisse avant que les pixels soient réduits. Rien n'est envoyé.",
      shortAnswer:
        "Pour réduire le poids d'une image, choisissez une photo, gardez la cible de 500 KB par défaut ou tapez votre propre limite en KB, puis appuyez sur Compresser image. Le résultat est un JPG vérifié sous la cible.",
      actionLabel: "Compresser image",
      howItWorks: [
        "Choisissez une photo JPG, PNG, WebP ou HEIC, sur votre téléphone ou votre ordinateur.",
        "Gardez la cible par défaut de 500 KB, ou tapez la limite exacte en KB que votre site demande, pour réduire le poids d'une image en gardant la netteté.",
        "Le calcul teste des niveaux de qualité JPEG entre 92 et 60 pour préserver la netteté.",
        "Seulement si la photo dépasse encore la cible à la qualité 60, les dimensions en pixels sont réduites, puis l'outil recontrôle.",
        "Vérifiez le JPG compressé et téléchargez-le directement depuis votre navigateur.",
      ],
      facts: [
        { label: "Taille cible", value: "500 KB par défaut. Tapez toute limite en KB dont vous avez besoin" },
        { label: "Usage courant", value: "Photos haute résolution pour le web, photos de portfolio et pièces jointes e-mail" },
        { label: "Format de sortie", value: "JPG" },
        { label: "Ordre de compression", value: "Teste la qualité JPEG de 92 à 60 avant de réduire la largeur ou la hauteur" },
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Taille max des fichiers", value: "50 MB sur ordinateur, 30 MB sur téléphone" },
        { label: "Navigateurs", value: "Chrome et Edge 69 ou plus récent, Firefox 105 ou plus récent, Safari 16.4 ou plus récent" },
      ],
      faqs: [
        {
          q: "Comment compresser une image sans la rendre floue ?",
          a: "Commencez avec une cible comme 500 KB. L'outil ajuste seulement la qualité JPEG et garde la largeur et la hauteur en pixels de votre original.",
        },
        {
          q: "Puis-je taper une limite en KB autre que 500 KB ?",
          a: "Oui. Tapez la cible voulue dans la case KB, par exemple 20, 50, 100 ou 200.",
        },
        {
          q: "Que devient le fond transparent d'un PNG ?",
          a: "La compression à une taille cible produit un JPG, donc les pixels transparents du fond sont remplis en blanc uni.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Cible de 500 KB", detail: "Tapez la taille qu'il vous faut" },
        { title: "JPG en sortie", detail: "Vérifié sous la cible" },
      ],
    },
    {
      slug: "resize-image",
      localSlug: "redimensionner-image",
      primaryKeyword: "redimensionner image",
      secondaryKeywords: [
        "changer la taille d'une image",
        "redimensionner photo en pixels",
        "réduire une image en pixels",
        "redimensionneur d'images",
      ],
      title: "Redimensionner image en ligne, gratuit et sans envoi",
      h1: "Redimensionner image en ligne",
      blurb: "Largeur et hauteur en pixels, ou moitié et quart",
      metaDescription:
        "Redimensionner image en pixels dans votre navigateur. Saisissez une largeur et une hauteur, ou la moitié ou le quart. Rien n'est envoyé, sans compte.",
      shortAnswer:
        "Pour redimensionner une image en pixels, choisissez le fichier, saisissez une largeur et une hauteur, puis appuyez sur Redimensionner l'image. Les proportions restent verrouillées sauf si vous les désactivez.",
      actionLabel: "Redimensionner l'image",
      howItWorks: [
        "Choisissez une image pour changer sa taille en pixels. La page affiche un aperçu et la taille d'origine.",
        "Saisissez une largeur ou une hauteur. Garder les proportions est activé par défaut, donc l'autre dimension se remplit toute seule.",
        "Ou appuyez sur Moitié ou Quart pour remplir les deux champs d'un coup.",
        "Appuyez sur Redimensionner l'image. Ce redimensionneur d'images refait le dessin de la photo à la nouvelle taille, dans votre navigateur.",
        "Téléchargez l'image redimensionnée.",
      ],
      facts: [
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Format de sortie", value: "JPG, PNG et WebP gardent leur format. Les autres formats sont enregistrés en JPG" },
        { label: "Qualité", value: "Les JPG et WebP sont enregistrés à la qualité 90" },
        { label: "Plus grand côté", value: "12000 pixels" },
        { label: "Total de pixels", value: "Environ 16 millions de pixels" },
        { label: "Proportions", value: "Gardées par défaut. Désactivez Garder les proportions pour régler la largeur et la hauteur séparément" },
        { label: "Taille max des fichiers", value: "50 MB sur ordinateur, 30 MB sur téléphone" },
        { label: "Navigateurs", value: "Chrome et Edge 69 ou plus récent, Firefox 105 ou plus récent, Safari 16.4 ou plus récent" },
      ],
      faqs: [
        {
          q: "Comment redimensionner une image en pixels ?",
          a: "Choisissez l'image, saisissez une largeur ou une hauteur en pixels, puis appuyez sur Redimensionner l'image. Avec Garder les proportions activé, l'autre dimension est calculée pour vous.",
        },
        {
          q: "Agrandir une image la rend-elle plus nette ?",
          a: "Non. Agrandir une image au-delà de l'original n'ajoute pas de détail, elle peut donc paraître floue.",
        },
        {
          q: "Le redimensionnement garde-t-il le format de l'image ?",
          a: "JPG, PNG et WebP gardent leur format. Les autres formats sont enregistrés en JPG. Les fichiers JPG et WebP sont enregistrés à la qualité 90.",
        },
        {
          q: "Quelle est la plus grande taille possible ?",
          a: "Le côté le plus long peut aller jusqu'à 12000 pixels, et le total peut atteindre environ 16 millions de pixels. Les tailles au-delà de ces limites ne sont pas autorisées.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Jusqu'à 50 MB", detail: "Sur ordinateur" },
        { title: "Même format en sortie", detail: "JPG, PNG et WebP restent tels quels" },
      ],
    },
    {
      slug: "heic-to-jpg",
      localSlug: "heic-en-jpg",
      primaryKeyword: "heic en jpg",
      secondaryKeywords: [
        "convertir heic en jpg",
        "convertir photo iphone en jpg",
        "convertisseur heic en jpg",
        "ouvrir photo heic sur windows",
      ],
      title: "Convertir HEIC en JPG en ligne, sans envoi de fichier",
      h1: "Convertir HEIC en JPG",
      blurb: "Ouvrir les photos d'iPhone sous Windows et en ligne",
      metaDescription:
        "Convertir HEIC en JPG pour une photo d'iPhone, dans votre navigateur. Choisissez la qualité, puis téléchargez le fichier. Aucun serveur ne reçoit votre photo.",
      shortAnswer:
        "Pour convertir une photo d'iPhone en JPG et ouvrir une photo HEIC sous Windows, utilisez ce convertisseur HEIC en JPG dans le navigateur. Choisissez le fichier HEIC, sélectionnez une qualité, puis appuyez sur Convertir en JPG.",
      actionLabel: "Convertir en JPG",
      howItWorks: [
        "Choisissez une photo HEIC ou HEIF depuis votre iPhone ou votre ordinateur.",
        "Choisissez une qualité JPG : 92 pour le fichier le plus lourd, 80 pour un équilibre, ou 60 pour le plus léger.",
        "Appuyez sur Convertir en JPG. Ce convertisseur d'images HEIC décode la photo dans votre navigateur.",
        "La photo est remise dans le bon sens avant d'être enregistrée.",
        "Téléchargez le fichier JPG une fois la conversion terminée.",
      ],
      facts: [
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Entrée", value: "Photos HEIC ou HEIF, comme celles enregistrées par un iPhone" },
        { label: "Sortie", value: "JPG" },
        { label: "Qualité", value: "92 pour le fichier le plus lourd, 80 pour un équilibre, ou 60 pour le plus léger" },
        { label: "Décodage", value: "Safari lit le HEIC lui-même. Les autres navigateurs téléchargent un décodeur lors de la conversion de la première photo" },
        { label: "Plusieurs images", value: "Un fichier HEIC qui contient plusieurs images donne l'image principale" },
        { label: "Live Photos", value: "La partie vidéo d'une Live Photo n'est pas incluse" },
        { label: "Taille max des fichiers", value: "50 MB sur ordinateur, 30 MB sur téléphone" },
        { label: "Navigateurs", value: "Chrome et Edge 69 ou plus récent, Firefox 105 ou plus récent, Safari 16.4 ou plus récent" },
      ],
      faqs: [
        {
          q: "Comment convertir une photo HEIC en JPG ?",
          a: "Choisissez la photo HEIC, sélectionnez une qualité, puis appuyez sur Convertir en JPG. Téléchargez le JPG une fois la conversion terminée.",
        },
        {
          q: "Pourquoi ma photo d'iPhone ne s'ouvre pas sous Windows ?",
          a: "Les iPhone enregistrent les photos en HEIC par défaut. Beaucoup d'applications Windows, de sites et de formulaires d'envoi ne savent pas ouvrir le HEIC, donc une copie JPG est plus pratique.",
        },
        {
          q: "Puis-je convertir plusieurs photos HEIC à la fois ?",
          a: "Non. L'outil convertit une photo à la fois, donc répétez les étapes pour chaque image.",
        },
        {
          q: "Le JPG garde-t-il l'orientation de la photo ?",
          a: "Oui. La photo est remise dans le bon sens avant d'être enregistrée, donc elle n'apparaît pas de travers.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Jusqu'à 50 MB", detail: "Sur ordinateur" },
        { title: "JPG en sortie", detail: "Prêt à télécharger" },
      ],
      options: {
        quality: {
          label: "Qualité",
          choices: {
            "60": "Plus faible, fichier plus léger",
            "80": "Équilibré",
            "92": "Élevée, fichier plus lourd",
          },
        },
      },
      commonMistake: {
        message: "Cette photo est déjà un JPG, il n'y a donc rien à convertir.",
        hint: "Un iPhone remet en général aux sites une copie JPG lorsque vous choisissez une photo dans la photothèque. Pour convertir un fichier HEIC d'origine, choisissez-le depuis l'application Fichiers, ou ouvrez cette page sur un ordinateur.",
      },
    },
    {
      slug: "compress-video-to-size",
      localSlug: "compresser-video",
      primaryKeyword: "compresser vidéo",
      secondaryKeywords: [
        "compresser une vidéo à une taille donnée",
        "compresser une vidéo à 10 MB",
        "réduire la taille d'une vidéo",
        "rendre une vidéo plus légère",
      ],
      title: "Compresser vidéo à une taille donnée, gratuit et privé",
      h1: "Compresser vidéo à une taille donnée",
      blurb: "Une cible en MB, et le débit s'ajuste pour la respecter",
      metaDescription:
        "Compresser vidéo à une taille précise en MB. Indiquez la cible, et l'outil fait passer le fichier sous cette limite dans votre navigateur. Sans envoi ni compte.",
      shortAnswer:
        "Pour compresser une vidéo à une taille précise en MB, choisissez le fichier, saisissez la cible voulue, puis appuyez sur Compresser la vidéo. Ce réducteur de taille de vidéo calcule le débit à partir de votre cible et de la durée du clip, puis vérifie que le résultat tient dans la limite.",
      actionLabel: "Compresser la vidéo",
      howItWorks: [
        "Choisissez une vidéo sur votre téléphone ou votre ordinateur. Elle reste sur votre appareil.",
        "Saisissez la taille cible en MB, par exemple pour compresser une vidéo à 10 MB, qui est la valeur par défaut.",
        "L'outil divise la taille cible par la durée de la vidéo pour obtenir un débit, avec une petite marge de sécurité.",
        "Si ce débit est trop faible pour une image correcte, il réduit aussi la résolution pour réduire la taille d'une vidéo proprement.",
        "Le résultat est vérifié pour rendre la vidéo plus légère sans dépasser la cible. Si le fichier dépasse la cible, l'outil recommence avec un débit plus bas avant que vous le téléchargiez.",
      ],
      facts: [
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil" },
        { label: "Envoi", value: "Aucun. La vidéo n'est jamais envoyée à un serveur" },
        { label: "Cible par défaut", value: "10 MB. Vous pouvez taper une taille quelconque" },
        { label: "Compte", value: "Inutile" },
        { label: "Formats d'entrée", value: "MP4, MOV, WebM et MKV, lorsque votre navigateur peut décoder la vidéo" },
        { label: "Format de sortie", value: "MP4 avec vidéo H.264 et son AAC" },
        { label: "Taille max des fichiers", value: "2 GB sur ordinateur, 1 GB sur téléphone" },
        { label: "Navigateurs", value: "Chrome et Edge 94 ou plus récent, Safari 16.4 ou plus récent, Firefox 130 ou plus récent sur ordinateur" },
      ],
      faqs: [
        {
          q: "Comment compresser une vidéo à une taille précise ?",
          a: "Choisissez la vidéo, saisissez la taille voulue en MB, puis appuyez sur Compresser la vidéo. L'outil calcule le débit qui correspond à votre cible et vérifie la taille finale avant le téléchargement.",
        },
        {
          q: "Compresser une vidéo à une taille plus petite réduit-il la qualité ?",
          a: "Oui. Un fichier plus petit a moins de bits pour chaque seconde de vidéo, donc une partie du détail se perd. Les clips courts gardent plus de qualité que les longs à la même taille cible. Pour les vidéos longues et les petites cibles, l'outil réduit la résolution pour que l'image reste propre.",
        },
        {
          q: "Ma vidéo est-elle envoyée sur un serveur ?",
          a: "Non. La vidéo est lue et compressée par votre propre navigateur. Rien n'est envoyé nulle part, donc cela fonctionne aussi pour les vidéos privées.",
        },
        {
          q: "Pourquoi le résultat est-il un peu plus petit que ma cible ?",
          a: "L'outil vise volontairement un peu sous votre cible. Les encodeurs vidéo n'atteignent pas une taille exacte, donc la marge garantit que le fichier respecte la limite.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Cible de 10 MB", detail: "Tapez la taille qu'il vous faut" },
        { title: "MP4 en sortie", detail: "Vidéo H.264, son AAC" },
      ],
    },
    {
      slug: "compress-video-for-whatsapp",
      localSlug: "compresser-video-pour-whatsapp",
      primaryKeyword: "compresser vidéo pour whatsapp",
      secondaryKeywords: [
        "envoyer une grosse vidéo sur whatsapp",
        "limite de taille vidéo whatsapp",
        "compresser vidéo à envoyer sur whatsapp",
        "rendre une vidéo plus légère pour whatsapp",
      ],
      title: "Compresser vidéo pour WhatsApp, gratuit et dans votre navigateur",
      h1: "Compresser vidéo pour WhatsApp",
      blurb: "Cible de 64 MB, valable sur connexion lente comme rapide",
      metaDescription:
        "Compresser vidéo pour WhatsApp dans votre navigateur. La cible de 64 MB respecte la limite vidéo, même sur une connexion lente. Sans envoi ni compte.",
      shortAnswer:
        "WhatsApp envoie une vidéo en tant que média jusqu'à 64 MB sur une connexion lente, et jusqu'à 100 MB sur une connexion rapide. Pour compresser une vidéo pour WhatsApp, gardez la cible de 64 MB et appuyez sur Compresser la vidéo, afin d'envoyer une grosse vidéo sur WhatsApp quelle que soit la connexion.",
      actionLabel: "Compresser la vidéo",
      howItWorks: [
        "Choisissez la vidéo à envoyer. Votre navigateur la lit, et rien n'est envoyé à WhatsApp pour l'instant.",
        "La cible de 64 MB est la plus basse des deux limites de taille vidéo de WhatsApp, donc un seul fichier fonctionne à toutes les vitesses de connexion.",
        "L'outil règle le débit à partir de cette cible et de la durée de la vidéo, avec une petite marge.",
        "Si le débit est trop faible pour une image propre, la résolution baisse en premier.",
        "Le résultat est vérifié par rapport à la cible. S'il est trop lourd, un débit plus bas est essayé. Téléchargez ensuite le MP4.",
      ],
      facts: [
        {
          label: "WhatsApp : vidéo envoyée en tant que média sur une connexion rapide",
          value: "100 MB en 720p. Vérifié le 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "WhatsApp : vidéo envoyée en tant que média sur une connexion lente",
          value: "64 MB en 480p. Vérifié le 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "WhatsApp : tout fichier envoyé comme document",
          value: "2 GB. Vérifié le 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        { label: "Cible de cette page", value: "64 MB par défaut, la plus basse des limites de taille vidéo de WhatsApp. Vous pouvez taper une autre taille" },
        { label: "Format de sortie", value: "MP4 avec vidéo H.264 et son AAC" },
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Taille max des fichiers", value: "2 GB sur ordinateur, 1 GB sur téléphone" },
        { label: "Navigateurs", value: "Chrome et Edge 94 ou plus récent, Safari 16.4 ou plus récent, Firefox 130 ou plus récent sur ordinateur" },
      ],
      faqs: [
        {
          q: "Comment envoyer une grosse vidéo sur WhatsApp ?",
          a: "Compressez-la à 64 MB, puis envoyez le MP4 comme vidéo dans WhatsApp. Un fichier trop lourd pour la limite vidéo peut être envoyé comme document, qui autorise jusqu'à 2 GB.",
        },
        {
          q: "Pourquoi la cible WhatsApp est-elle de 64 MB ?",
          a: "64 MB est la plus basse des deux limites vidéo de WhatsApp. La limite pour une connexion rapide est de 100 MB et celle pour une connexion lente est de 64 MB, donc un fichier de 64 MB s'envoie dans les deux cas.",
        },
        {
          q: "Puis-je envoyer une vidéo de plus de 2 GB sur WhatsApp ?",
          a: "Non. Les documents WhatsApp sont limités à 2 GB, donc une vidéo plus grande doit d'abord être raccourcie avant d'être envoyée.",
        },
        {
          q: "La compression envoie-t-elle ma vidéo ?",
          a: "Non. La compression se fait dans votre navigateur. Le MP4 n'est envoyé à WhatsApp que lorsque vous l'envoyez depuis votre téléphone ou votre ordinateur.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Cible de 64 MB", detail: "Selon la page d'aide de WhatsApp" },
        { title: "MP4 en sortie", detail: "Vidéo H.264, son AAC" },
      ],
    },
    {
      slug: "mp4-to-mp3",
      localSlug: "mp4-en-mp3",
      primaryKeyword: "mp4 en mp3",
      secondaryKeywords: [
        "convertir mp4 en mp3",
        "extraire l'audio d'une vidéo",
        "vidéo en mp3",
        "obtenir un mp3 depuis un mp4",
      ],
      title: "Convertisseur MP4 en MP3, gratuit et sans envoi",
      h1: "Convertir MP4 en MP3",
      blurb: "Extrait la bande son à 192 kbps par défaut",
      metaDescription:
        "Convertir MP4 en MP3 dans votre navigateur. La bande son est extraite de la vidéo et encodée en MP3 à la qualité choisie. Sans envoi ni compte.",
      shortAnswer:
        "Pour convertir une vidéo en MP3 avec ce convertisseur MP4 en MP3 dans le navigateur, choisissez la vidéo et appuyez sur Convertir en MP3. Vous obtenez un MP3 à partir d'un MP4 à 192 kbps par défaut, la piste image étant supprimée.",
      actionLabel: "Convertir en MP3",
      howItWorks: [
        "Choisissez un MP4, MOV, WebM ou une autre vidéo sur votre appareil.",
        "Pour extraire l'audio d'une vidéo, l'outil trouve la piste son dans le fichier et laisse l'image de côté.",
        "Il décode ce son et l'encode en MP3 au débit choisi. La valeur par défaut est 192 kbps.",
        "Si la vidéo n'a pas de piste son, l'outil s'arrête et affiche une erreur claire.",
        "Téléchargez le fichier MP3.",
      ],
      facts: [
        { label: "Où il fonctionne", value: "Dans votre navigateur, sur votre appareil. Rien n'est envoyé" },
        { label: "Formats d'entrée", value: "MP4, MOV, WebM et d'autres fichiers vidéo courants" },
        { label: "Format de sortie", value: "MP3" },
        { label: "Choix de qualité", value: "De 64 à 320 kbps. La valeur par défaut est 192 kbps" },
        { label: "Taille max des fichiers", value: "2 GB sur ordinateur, 1 GB sur téléphone" },
        { label: "Navigateurs", value: "Chrome et Edge 94 ou plus récent, Firefox 130 ou plus récent, Safari 26 ou plus récent" },
      ],
      faqs: [
        {
          q: "Comment obtenir un MP3 à partir d'une vidéo MP4 ?",
          a: "Choisissez le MP4 sur cette page et appuyez sur Convertir en MP3. Le son est extrait de la vidéo et enregistré en fichier MP3 que vous pouvez télécharger.",
        },
        {
          q: "Convertir un MP4 en MP3 fait-il perdre en qualité ?",
          a: "Souvent un peu. Le son est décodé puis réencodé en MP3, ce qui ajoute une légère perte. Choisir 320 kbps garde le plus de détail, et la valeur par défaut est 192 kbps.",
        },
        {
          q: "Que se passe-t-il si ma vidéo n'a pas de son ?",
          a: "L'outil affiche une erreur claire au lieu de créer un MP3, car il n'y a pas de piste son à convertir.",
        },
        {
          q: "Ma vidéo est-elle envoyée lorsque je la convertis ?",
          a: "Non. Votre navigateur lit la vidéo et crée le MP3, donc le fichier reste sur votre téléphone ou votre ordinateur.",
        },
      ],
      strip: [
        { title: "Reste sur votre appareil", detail: "Votre fichier n'est jamais envoyé" },
        { title: "Jusqu'à 2 GB", detail: "Sur ordinateur" },
        { title: "MP3 en sortie", detail: "Prêt à télécharger" },
      ],
      options: {
        bitrate: {
          label: "Qualité du MP3",
          choices: {
            "64": "64 kbps, le plus léger",
            "96": "96 kbps, léger",
            "128": "128 kbps, standard",
            "192": "192 kbps, élevée",
            "320": "320 kbps, la meilleure",
          },
        },
      },
    },
  ],
  limitPages: [
    {
      slug: "whatsapp-video-size-limit",
      localSlug: "taille-max-video-whatsapp",
      platform: "WhatsApp",
      primaryKeyword: "taille max vidéo whatsapp",
      title: "Taille max vidéo WhatsApp : 100 MB, 64 MB et 2 GB",
      h1: "Taille max vidéo WhatsApp",
      metaDescription:
        "Taille max vidéo WhatsApp : 100 MB en 720p sur connexion rapide, 64 MB en 480p sur connexion lente. Les documents peuvent faire 2 GB. Sourcé et daté.",
      shortAnswer:
        "WhatsApp envoie les vidéos jusqu'à 100 MB en 720p sur une connexion rapide, et jusqu'à 64 MB en 480p sur une connexion lente. Tout fichier envoyé comme document peut aller jusqu'à 2 GB.",
      tips: [
        "Compressez la vidéo à 64 MB. Cette taille passe sur les connexions lentes comme rapides.",
        "Découpez-la à la partie utile. Un clip plus court est un fichier plus léger.",
        "Pour garder la pleine qualité, envoyez la vidéo comme document plutôt que comme média. Les documents peuvent aller jusqu'à 2 GB.",
      ],
      faqs: [
        {
          q: "Quelle est la taille maximale d'une vidéo sur WhatsApp ?",
          a: "100 MB en 720p lorsque votre connexion est rapide, et 64 MB en 480p lorsqu'elle est lente. Cela concerne les vidéos envoyées comme média.",
        },
        {
          q: "Comment envoyer une longue vidéo sur WhatsApp ?",
          a: "Compressez-la à 64 MB, ou découpez-la en clip plus court. Vous pouvez aussi l'envoyer comme document, que WhatsApp accepte jusqu'à 2 GB.",
        },
        {
          q: "Pourquoi WhatsApp réduit-il la qualité de ma vidéo ?",
          a: "Les vidéos envoyées comme média sont limitées à 720p ou 480p selon votre connexion. L'envoi du fichier comme document le conserve tel quel.",
        },
        {
          q: "Quelle est la limite de taille des documents WhatsApp ?",
          a: "2 GB pour tout fichier envoyé comme document.",
        },
      ],
      rows: {
        whatsappVideoFast: {
          appliesTo: "Vidéo envoyée comme média sur une connexion rapide",
        },
        whatsappVideoSlow: {
          appliesTo: "Vidéo envoyée comme média sur une connexion lente",
        },
        whatsappDocument: {
          appliesTo: "Tout fichier envoyé comme document",
        },
      },
      toolSlugs: ["compress-video-for-whatsapp", "compress-video-to-size"],
    },
    {
      slug: "gmail-attachment-size-limit",
      localSlug: "taille-max-piece-jointe-gmail",
      platform: "Gmail",
      primaryKeyword: "taille max pièce jointe gmail",
      title: "Taille max pièce jointe Gmail : 25 MB par e-mail",
      h1: "Taille max pièce jointe Gmail",
      metaDescription:
        "Taille max pièce jointe Gmail : 25 MB par e-mail, toutes pièces jointes comprises, sur compte personnel. Plus gros, le fichier passe par Drive. Sourcé et daté.",
      shortAnswer:
        "La taille max d'une pièce jointe Gmail est de 25 MB dans un même e-mail, sur un compte personnel. Ce total englobe toutes les pièces jointes, et les fichiers plus gros sont envoyés sous forme de liens Google Drive.",
      tips: [
        "Compressez la vidéo à environ 18 MB avec le compresseur vidéo. L'encodage pour l'e-mail ajoute du poids, donc un fichier juste à 25 MB peut quand même être refusé.",
        "Compressez les photos avant de les joindre. Quelques photos de téléphone en pleine taille peuvent remplir 25 MB.",
        "Compressez le PDF, ou envoyez-le dans un e-mail séparé.",
        "Pour les fichiers plus gros, laissez Gmail envoyer un lien Google Drive au lieu d'une pièce jointe.",
      ],
      faqs: [
        {
          q: "Quelle est la taille maximale d'une pièce jointe dans Gmail ?",
          a: "25 MB pour l'ensemble des pièces jointes d'un même e-mail sur un compte Gmail personnel. Les fichiers au-delà sont envoyés sous forme de liens Google Drive.",
        },
        {
          q: "La limite Gmail s'applique-t-elle par fichier ou par e-mail ?",
          a: "Par e-mail. Les 25 MB correspondent au total de toutes les pièces jointes du message.",
        },
        {
          q: "Comment envoyer une vidéo de plus de 25 MB dans Gmail ?",
          a: "Compressez-la à environ 18 MB avec le compresseur vidéo, ou envoyez-la comme lien Google Drive.",
        },
        {
          q: "Pourquoi Gmail dit-il que mon fichier de 20 MB est trop gros ?",
          a: "Les pièces jointes grossissent d'environ un tiers lorsqu'elles sont encodées pour l'e-mail, donc gardez le total bien en dessous de 25 MB.",
        },
      ],
      rows: {
        gmail: {
          appliesTo: "Toutes les pièces jointes d'un même message, comptes personnels",
          note: "Les fichiers plus gros sont envoyés sous forme de liens Google Drive.",
        },
      },
      toolSlugs: ["compress-video-to-size", "compress-image", "compress-pdf"],
    },
  ],
};

export default content;
