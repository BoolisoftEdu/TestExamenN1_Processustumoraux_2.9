# Test Examen blanc n°1 — UE 2.9 Processus tumoraux

Document reçu : QUIZZ N1 2.9(2).docx. Date du sujet : 18/12/2026.
37 questions présentes : 17 QCS + 20 QCM. Le document annonce 40, mais les numéros 18, 19 et 20 sont absents. Aucune question inventée. Numéros et répétitions conservés. Corrigés saisis selon les mentions Réponse(s) du document, sans validation clinique indépendante. Le détail question/réponse est visible au formateur.

## Fonctionnement
Nom/prénom obligatoires, sans promotion. Interface PC/mobile, Suivant actif après au moins un choix; pour les QCM, sélectionner tous les choix avant Suivant. Sauvegarde progressive au serveur; la validation de toutes les questions par Suivant clôture et envoie automatiquement la copie. Pas de bouton Terminer. Paramètres formateur : durée, limite de tentatives, reprise autorisée. Reprise dans le même navigateur et sur le même domaine. Tableau des copies terminées/en cours, statistiques, corrigé et export Excel/CSV. L'identité étudiante reste déclarative. Le chronomètre continue pendant une interruption; le serveur vérifie l'échéance au prochain appel.

## Netlify via GitHub
Décompresser. Déposer le contenu de ce dossier à la racine d'un NOUVEAU dépôt GitHub dédié à UE2.9. Conserver les dossiers public, netlify, scripts et tests. Ne pas envoyer seulement le ZIP. Dans Netlify importer ce dépôt : build npm run build, publication public, fonctions netlify/functions (netlify.toml les précise déjà). Ajouter la variable secrète ADMIN_PASSWORD de votre choix dans Netlify avec portée Functions, puis publier. Aucun mot de passe n'est livré dans le code. Stockage central Netlify Blobs : ue29-examen-blanc-1-data. Ce dossier emploie Netlify Blobs, pas Supabase. Si vous aviez la précédente version UE2.9 Supabase, ses résultats et sessions ne sont pas migrés : exporter avant transition et utiliser un nouveau projet.

## Cloudflare via le même dépôt GitHub, sans terminal local
1. Créer une base D1 nommée ue29-examen-blanc-1 dans Cloudflare.
2. Remplacer REMPLACER_PAR_ID_D1 dans wrangler.jsonc par l'identifiant de cette base.
3. Dans la console D1, exécuter cloudflare/schema.sql.
4. Workers & Pages > Create application > Import a repository, sélectionner le dépôt UE2.9. Nom Worker : test-examen-blanc-1-ue29. Dossier racine : racine du dépôt. Commande de compilation : vide. Commande de déploiement : npx --yes --package=wrangler@4 wrangler deploy.
5. Publier puis ajouter dans Settings > Variables and Secrets le secret ADMIN_PASSWORD de votre choix. Vérifier le binding DB sur votre base D1.
6. Le lien workers.dev retourné est le lien à distribuer après test étudiant/formateur. Aucun déploiement réel n'est réalisé par ce ZIP.

Par défaut Cloudflare sert tout directement. Facultatif : NETLIFY_ORIGIN dans vars de wrangler.jsonc active la récupération des fichiers publics depuis Netlify, avec repli Cloudflare en cas d'erreur, dépassement de délai ou contenu incorrect. Les API restent sur Cloudflare. Le lien d'entrée doit être celui de Cloudflare. Les bases Netlify et D1 sont séparées, pas synchronisées.

## Vérification après publication
Ouvrir /api/questions : la réponse doit être un tableau de 37 questions sans corrigés. Si une page HTML apparaît, vérifier le Worker/routage. Si l'API signale une configuration incomplète, vérifier ADMIN_PASSWORD et le binding DB. Faire un essai sous identité fictive, puis retrouver ses réponses depuis un autre navigateur formateur. Tester aussi sur iPhone/Safari avant diffusion.

## Limites et données
Les quotas des offres gratuites peuvent interrompre l'accès ou les enregistrements. Ce projet n'offre pas de garantie de charge pour 200 étudiants. Surveiller les métriques et effectuer un test représentatif avant une évaluation. Exporter régulièrement les résultats; ne pas mettre les secrets ou données nominatives dans GitHub. Les résultats restent attachés au site/base choisis : ne pas supprimer la base à chaque mise à jour.

## Contenu pédagogique à relire
Les réponses sont celles du document, notamment Q10 = B. La formulation de Q10 et son corrigé méritent une relecture par le formateur avant notation. Les doublons Q1/Q6, Q2/Q7, Q3/Q8, Q21/Q35, Q25/Q37 et Q27/Q39 sont conservés. Les questions 18–20 ne sont pas reconstituées.

## Tests locaux
Installer les dépendances avec npm ci, puis npm run build et npm test. Les tests contrôlent la sauvegarde, la reprise, l'accès formateur, la clôture automatique et les exports; ils ne constituent pas une validation médicale ni un test Safari réel.
