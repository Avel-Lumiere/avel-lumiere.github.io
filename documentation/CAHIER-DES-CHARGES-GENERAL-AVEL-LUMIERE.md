# Cahier des charges général — Avel & Lumière

**Version :** 0.3 — confidentialité des livres et visibilité publique des applications  
**Périmètre :** organisation Avel & Lumière, site vitrine, administration centrale, blog et applications  
**Statut :** base de travail à valider avec la responsable du projet

---

## 1. Objet du projet

Avel & Lumière constitue l'organisation et l'écosystème numérique qui rassemble les contenus, services, publications et applications à vocation spirituelle.

Le projet doit fournir :
- une présence publique claire pour présenter l'organisation et ses ressources ;
- un espace privé pour administrer les contenus et les publications ;
- un blog éditorial ;
- un fonds de livres, recueils et manuscrits avec bibliothèque numérique ;
- deux applications autonomes : **La Source du Matin** et **Ma Course Spirituelle** ;
- une infrastructure commune, sécurisée, maintenable et évolutive.

Le présent cahier des charges couvre l'ensemble de cet écosystème. Il sert de référence pour la conception, le développement, les tests, la mise en ligne et la maintenance.

## 2. Objectifs généraux

1. Donner à Avel & Lumière une identité numérique cohérente.
2. Centraliser la gestion éditoriale sans rendre les applications dépendantes de l'affichage du site vitrine.
3. Permettre la publication et la programmation de contenus depuis une administration privée.
4. Garantir l'autonomie fonctionnelle des applications et un usage hors connexion pour les contenus déjà téléchargés.
5. Pour Ma Course Spirituelle, proposer un compte personnel avec synchronisation sécurisée entre appareils.
6. Protéger les données personnelles et les écrits privés des utilisateurs.
7. Faciliter l'évolution du projet sans reconstruire l'ensemble à chaque ajout.

## 3. Périmètre fonctionnel

### 3.1 Organisation Avel & Lumière

L'espace organisation doit permettre de présenter :
- la mission et la vision d'Avel & Lumière ;
- les valeurs et les engagements ;
- les activités et ressources ;
- les applications et leurs liens d'accès ;
- les actualités, publications et coordonnées de contact ;
- les informations institutionnelles et documents utiles.

Les textes définitifs, statuts juridiques, coordonnées officielles, responsables, mentions institutionnelles et éventuelles modalités d'adhésion ou de soutien devront être fournis et validés par la responsable du projet. Aucune information juridique ou institutionnelle ne devra être inventée.

#### 3.1.1 Livres, recueils et bibliothèque numérique

Les livres et recueils constituent un volet à part entière d'Avel & Lumière. À ce stade, **tous les livres, recueils et manuscrits restent strictement privés**. Aucun catalogue public, extrait, couverture, résumé ou lien de vente ne doit être affiché sur le site, le blog ou les applications. Une éventuelle ouverture au public fera l'objet d'une décision et d'une validation ultérieures.

**Fonds documentaire privé — livres et recueils**
- conserver les ouvrages, recueils et fichiers sources dans un espace privé réservé aux personnes autorisées ;
- permettre leur recherche et leur classement par titre, auteur, thème, collection et statut ;
- gérer les droits d'accès, de consultation, de téléchargement et de modification ;
- ne rendre aucun élément visible publiquement à ce stade ;
- prévoir une option d'ouverture publique future, désactivée par défaut et soumise à validation explicite.

**Espace privé — Manuscrits et préparation éditoriale**
- conserver les manuscrits et fichiers sources non publiés ;
- gérer les versions successives et l'historique des corrections ;
- joindre couvertures, annexes, illustrations et éléments de mise en page ;
- suivre les étapes : idée, rédaction, réécriture, relecture, correction, mise en page, validation et publication ;
- préparer les exports nécessaires à l'impression et à l'édition numérique ;
- limiter l'accès aux personnes explicitement autorisées.

**Fiches d'ouvrage — champs prévus**
Titre, sous-titre, auteur, résumé, couverture, collection, thème, langue, formats, nombre de pages, ISBN, statut éditorial, date de publication, droits et autorisations, extrait public et liens de diffusion. Les champs inconnus restent non renseignés jusqu'à validation.

**Règles impératives**
- Tous les livres, recueils et manuscrits sont privés pour le moment.
- Aucun titre, couverture, résumé, extrait ou fichier ne doit apparaître sur le site public, le blog ou dans les applications.
- Aucune publication ou mise en vente n'est autorisée à ce stade.
- Toute évolution vers une diffusion publique exigera une décision et une validation explicites.
- Les droits d'auteur, licences bibliques, illustrations et autorisations doivent être vérifiés avant diffusion.
- Les fichiers sources sont conservés séparément des fichiers destinés au public.

Ouvrages et projets déjà identifiés dans le contexte du projet, à confirmer lors de l'inventaire documentaire :
- **De l'ombre à la lumière — Ma rencontre avec Jésus-Christ** : projet autobiographique en réécriture.
- **La Source du Matin — Recueil de méditations** : projet de recueil de versets, méditations, pensées et prières.

Cette liste n'est pas considérée comme l'inventaire exhaustif du fonds Avel & Lumière.

### 3.2 Site vitrine public

Le site public est la porte d'entrée de l'écosystème.

Fonctions attendues :
- page d'accueil présentant Avel & Lumière ;
- présentation de l'organisation ;
- présentation distincte des deux applications ;
- aucune rubrique publique de livres pour le moment ; les livres restent dans l'espace documentaire privé ;
- accès au blog ;
- actualités et mises en avant éditoriales ;
- page contact ;
- pages de confidentialité, mentions légales et conditions d'utilisation lorsque nécessaires ;
- liens vers les versions web et les plateformes de téléchargement lorsqu'elles seront effectivement disponibles.

Exigences :
- affichage adapté aux téléphones, tablettes et ordinateurs ;
- navigation accessible et lisible ;
- référencement naturel de base ;
- performances correctes et images optimisées ;
- identité visuelle cohérente avec les éléments graphiques validés ;
- aucune annonce de téléchargement qui ne corresponde à une version réellement publiée.

### 3.3 Espace d'administration privé — Avel Admin

L'administration centrale est réservée aux personnes autorisées.

Fonctions à prévoir :
- connexion sécurisée ;
- gestion des utilisateurs administrateurs et de leurs rôles ;
- tableau de bord des contenus et publications ;
- création, modification, prévisualisation et archivage des contenus ;
- gestion des images et autres médias ;
- espace documentaire privé pour les livres, recueils, couvertures, fichiers sources et fiches descriptives ;
- gestion des versions, étapes éditoriales et droits d'accès ;
- programmation des dates de publication ;
- choix des canaux de diffusion : site, blog, La Source du Matin ou Ma Course Spirituelle selon le type de contenu ;
- historique des modifications ;
- suivi des publications et des erreurs de diffusion.

Rôles initiaux proposés :
- **Administrateur** : configuration, utilisateurs et droits ;
- **Éditeur** : création, modification et préparation des contenus ;
- **Lecteur** : consultation sans modification.

Les droits définitifs seront validés avant ouverture à d'autres intervenants.

### 3.4 Blog Avel & Lumière

Le blog est un espace éditorial public distinct des écrans fonctionnels des applications, mais relié à la même administration.

Fonctions attendues :
- liste des articles ;
- lecture d'un article ;
- classement par catégories et thèmes ;
- recherche ;
- articles mis en avant ;
- date de publication et auteur ou signature éditoriale ;
- images d'illustration avec textes alternatifs ;
- partage d'un article ;
- liens vers les deux applications publiques et les ressources publiques pertinentes ;
- aucune annonce ni lien public relatif aux livres tant que leur diffusion n'est pas autorisée ;
- archivage et conservation des articles.

Gestion éditoriale :
- rédaction en brouillon ;
- prévisualisation ;
- validation avant publication ;
- publication immédiate ou programmée ;
- modification avec historique ;
- dépublication ou archivage selon les droits.

Les catégories, rubriques, fréquence de publication et règles de signature restent à confirmer.

### 3.5 Application — La Source du Matin

L'application doit proposer une expérience quotidienne simple, lisible et utilisable sur téléphone et tablette.

Fonctions fonctionnelles à intégrer ou à confirmer lors de l'audit de l'application existante :
- verset biblique du jour ;
- méditation ;
- pensée du jour ;
- prière ;
- partage du verset et des contenus ;
- archives des publications ;
- navigation par thèmes ;
- réception et affichage des nouveaux contenus ;
- conservation locale des contenus déjà téléchargés pour consultation hors connexion.

Les références bibliques et traductions doivent être clairement indiquées. La traduction Louis Segond 21 est la préférence éditoriale exprimée pour les ressources bibliques du projet, sous réserve de respecter les droits et conditions d'utilisation applicables.

L'administration doit permettre de préparer et publier les contenus sans devoir modifier manuellement le code de l'application à chaque publication.

### 3.6 Application — Ma Course Spirituelle

L'application accompagne le parcours spirituel personnel de l'utilisateur.

Fonctions à auditer et à formaliser :
- parcours et programmes de lecture ;
- étapes et progression ;
- prières personnelles ;
- journal ou notes personnelles ;
- historique des parcours ;
- rappels et préférences, si retenus ;
- consultation des données déjà disponibles hors connexion.

**Décision confirmée : compte personnel avec synchronisation sécurisée entre appareils.**

Exigences associées :
- création de compte et connexion ;
- récupération ou réinitialisation sécurisée de l'accès ;
- synchronisation des données personnelles entre appareils autorisés ;
- stockage local temporaire pour permettre le travail hors connexion ;
- reprise de synchronisation au retour du réseau ;
- gestion explicite des conflits de modifications ;
- possibilité de consulter et gérer les appareils connectés ;
- possibilité d'exporter ses données ;
- procédure de fermeture du compte et de suppression des données selon les obligations applicables.

Les prières, notes et autres écrits personnels sont privés par défaut. Ils ne doivent jamais être publiés sur le blog ou partagés avec d'autres utilisateurs sans action claire et volontaire de leur auteur.

## 4. Architecture et échanges entre les services

Architecture cible :
- site vitrine public ;
- blog public ;
- administration privée Avel Admin ;
- API centrale versionnée ;
- base de données centrale ;
- stockage des médias ;
- service d'authentification ;
- applications autonomes avec stockage/cache local.

Principes :
- les contenus éditoriaux sont administrés centralement ;
- les applications récupèrent les contenus par une API documentée ;
- les données personnelles de Ma Course Spirituelle sont séparées des contenus publics ;
- chaque requête privée est authentifiée et autorisée côté serveur ;
- l'indisponibilité du site ou de l'administration ne doit pas empêcher l'ouverture des contenus déjà synchronisés dans les applications ;
- les applications ne contiennent aucune clé secrète d'administration ;
- les API sont versionnées pour permettre des évolutions progressives.

Pile technique envisagée, à confirmer après audit du dépôt existant :
- TypeScript pour les nouveaux services et composants partagés ;
- PostgreSQL pour les données structurées ;
- API documentée ;
- PWA pour les applications web installables ;
- Capacitor à étudier pour les distributions mobiles natives ;
- hébergement et sauvegardes portables.

Le dépôt existant doit être audité avant toute migration. Les pages, chemins, manifestes, service workers et applications actuellement utilisés ne doivent pas être supprimés ou renommés sans vérification.

## 5. Sécurité, confidentialité et protection des données

Exigences minimales :
- connexion sécurisée et gestion des sessions ;
- droits d'accès selon les rôles ;
- séparation stricte des données de chaque utilisateur ;
- chiffrement des échanges réseau ;
- protection des sauvegardes et secrets techniques ;
- limitation des tentatives de connexion et mécanismes de récupération de compte ;
- journalisation des événements de sécurité sans enregistrer le contenu intime des prières ou notes ;
- sauvegardes régulières et tests de restauration ;
- procédure de gestion des incidents ;
- export et suppression des données personnelles selon les règles applicables ;
- information claire des utilisateurs sur les données collectées et leur usage.

La conformité RGPD devra être vérifiée avant ouverture au public : responsable de traitement, finalités, base légale, minimisation, durées de conservation, sous-traitants, hébergement, droits des personnes, politique de confidentialité et registre des traitements si requis.

Les données spirituelles personnelles peuvent révéler des convictions religieuses. Leur traitement exige une analyse spécifique, une protection renforcée et la validation des fondements juridiques avant mise en production. La collecte doit rester limitée au strict nécessaire.

## 6. Identité visuelle et expérience utilisateur

- Conserver les éléments graphiques validés par la responsable du projet.
- Ne pas modifier un logo ou un écran de lancement sans demande explicite.
- Maintenir une cohérence visuelle entre le site, le blog et les applications.
- Prévoir des interfaces adaptées aux petits écrans.
- Employer une typographie lisible, des contrastes suffisants et une navigation simple.
- Éviter les écrans d'accueil redondants et les éléments décoratifs qui gênent l'accès au contenu.

Les maquettes et règles graphiques détaillées seront annexées après validation.

## 7. Publication et gestion des contenus

Cycle éditorial cible :
1. création du contenu ;
2. enregistrement en brouillon ;
3. prévisualisation ;
4. validation ;
5. programmation ou publication ;
6. distribution vers les canaux sélectionnés ;
7. contrôle du résultat ;
8. archivage et conservation de l'historique.

Chaque contenu publié doit avoir un identifiant stable, un type, un statut, une date, une version et, lorsque pertinent, une référence biblique ou une catégorie.

Une erreur de diffusion doit être visible dans l'administration et pouvoir être corrigée sans perte du contenu initial.

## 8. Applications téléchargeables et distribution

Objectif : fournir des applications réellement installables et maintenues.

Cibles à étudier et valider :
- application web progressive installable ;
- Android (paquet de publication adapté à la plateforme) ;
- iOS, sous réserve des comptes, certificats, appareils et processus de publication nécessaires ;
- affichage et ergonomie tablette.

Avant toute annonce de disponibilité :
- compilation reproductible ;
- tests sur appareils réels ;
- vérification des icônes, manifestes et écrans de lancement ;
- tests hors connexion ;
- tests de mise à jour ;
- politique de confidentialité et informations de store ;
- procédure de versionnement et de retour arrière.

## 9. Qualité, tests et critères de réception

Le projet ne sera considéré comme prêt que lorsque les tests suivants seront concluants.

### Site et blog
- pages accessibles sur mobile, tablette et ordinateur ;
- navigation et liens vérifiés ;
- articles publiables et archivables depuis l'administration ;
- prévisualisation conforme au rendu public ;
- référencement et accessibilité de base contrôlés.

### Administration
- accès réservé aux comptes autorisés ;
- droits vérifiés pour chaque rôle ;
- historique des modifications disponible ;
- programmation et publication vérifiées ;
- erreurs de diffusion signalées.

### La Source du Matin
- affichage des contenus du jour ;
- partage fonctionnel ;
- accès aux archives et thèmes ;
- fonctionnement hors connexion pour les contenus déjà téléchargés ;
- réception correcte des mises à jour.

### Ma Course Spirituelle
- création de compte et connexion ;
- synchronisation entre deux appareils ;
- isolation stricte entre deux comptes de test ;
- conservation des modifications hors connexion ;
- résolution vérifiable des conflits ;
- export et suppression testés ;
- absence de fuite des données personnelles dans les pages publiques et les journaux.

### Infrastructure
- sauvegarde automatisée ;
- restauration testée ;
- documentation de déploiement ;
- surveillance minimale des erreurs et disponibilité ;
- procédure de mise à jour et de retour arrière.

## 10. Organisation du développement

Le développement doit être progressif et traçable.

### Phase 1 — Audit et fondations
- inventaire des dépôts, pages et applications existants ;
- identification des chemins réellement utilisés ;
- audit des manifestes, service workers et dépendances ;
- rédaction et validation des règles fonctionnelles ;
- définition des données et des contrats API ;
- préparation de l'environnement de développement.

### Phase 2 — Socle central
- base de données ;
- API versionnée ;
- authentification ;
- administration privée ;
- gestion des contenus, médias, livres, manuscrits et publications ;
- sauvegardes et journalisation.

### Phase 3 — Blog et site vitrine
- connexion du site à la source éditoriale ;
- gestion des articles depuis l'administration ;
- validation des pages institutionnelles.

### Phase 4 — La Source du Matin
- raccordement progressif à l'API ;
- archives et contenus éditoriaux ;
- cache hors connexion ;
- tests et publication.

### Phase 5 — Ma Course Spirituelle
- comptes personnels ;
- stockage privé ;
- synchronisation multi-appareils ;
- gestion hors connexion et conflits ;
- export, suppression et tests de confidentialité.

### Phase 6 — Distribution et maintenance
- versions installables ;
- tests Android/iOS/tablette ;
- procédures de publication ;
- documentation utilisateur et technique ;
- maintenance corrective et évolutive.

## 11. Livrables attendus

- cahier des charges validé ;
- audit technique de l'existant ;
- architecture et schémas de données ;
- spécification des API ;
- maquettes des principaux écrans ;
- site vitrine ;
- blog administrable ;
- espace documentaire privé de gestion des livres, recueils et manuscrits ;
- administration Avel Admin ;
- La Source du Matin raccordée au système éditorial ;
- Ma Course Spirituelle avec comptes et synchronisation sécurisée ;
- applications installables après validation des plateformes ;
- documentation de déploiement, sauvegarde et maintenance ;
- plan de tests et procès-verbaux de recette.

## 12. Points à confirmer avant développement complet

Les éléments suivants ne doivent pas être considérés comme décidés tant qu'ils ne sont pas validés :
- nom officiel et présentation institutionnelle de chaque activité ;
- rubriques et catégories définitives du blog ;
- personnes autorisées à administrer ou rédiger ;
- modalités de contact, d'adhésion, de don ou de soutien, si ces fonctions sont souhaitées ;
- inventaire complet des livres, recueils, manuscrits et ressources documentaires ;
- droits de consultation, téléchargement et diffusion de chaque ouvrage ;
- règles de modération des commentaires, si les commentaires sont activés ;
- fournisseurs d'hébergement, d'authentification, de base de données et de stockage ;
- durée de conservation des données ;
- règles précises de synchronisation et de conservation des versions ;
- plateformes de distribution mobile et comptes éditeurs disponibles ;
- budget, calendrier cible et niveau de support attendu.

## 13. Règle de conduite du projet

Aucune modification visuelle ou fonctionnelle non demandée ne doit être appliquée aux applications existantes. Toute évolution doit être préparée, réalisée sur une branche dédiée, testée, documentée et présentée avec son état réel : proposé, développé, vérifié, déployé ou publié.

Le présent document est une base de cadrage. Il sera enrichi à partir de l'audit réel du code et des décisions validées par la responsable du projet.
