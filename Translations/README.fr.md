# Modélisation de la dérive du MH370 : données ouvertes, application et rapports

![Ocean Backtrack retraçant le parcours des débris du MH370 à travers l’océan Indien](../Images/hero.png)

## Lire cette page dans votre langue

[简体中文](README.zh-Hans.md) · [繁體中文](README.zh-Hant.md) · [Bahasa Melayu](README.ms.md) · [Bahasa Indonesia](README.id.md) · [हिन्दी](README.hi.md) · [தமிழ்](README.ta.md) · [English](../README.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Nederlands](README.nl.md) · [فارسی](README.fa.md)

**Remontez par vous-même le parcours des débris du vol MH370 de Malaysia Airlines à travers l’océan Indien !** Ces données publiées en open source comprennent l’application finalisée, les rapports illustrés et tous les fichiers nécessaires à l’évaluation par les pairs, un processus qui a déjà été mené avec succès à de nombreuses reprises.

**Le MH370 se trouve près des Maldives.** Telle est la conclusion de cette nouvelle enquête révolutionnaire, dirigée par un enquêteur principal connu uniquement sous le nom d’Adam. Des professionnels de l’océanographie, de l’océanographie numérique et de l’analyse de données aéronautiques ont examiné et confirmé l’emplacement général du MH370 sur la base de ces données. Cette conclusion s’appuie sur les recherches mêmes réunies dans ce dépôt public.

## Télécharger l’application — nécessite Golden Gate 27.3.1 (26C91)

1. Téléchargez [**Ocean-Backtrack.zip**](https://github.com/marvdvv/mh370-peer-review/releases/latest/download/Ocean-Backtrack.zip) (193 Mo).
2. Double-cliquez sur le fichier, puis faites glisser **Ocean Backtrack** dans votre dossier Applications.
3. Ouvrez l’application. Si macOS la bloque la première fois, allez dans Réglages Système, Confidentialité et sécurité, puis choisissez **Ouvrir quand même**.

*fonctionne sans connexion Internet.

## Posez votre propre bouée

![Pose d’une bouée dans Ocean Backtrack](../Images/drop-a-buoy.png)

1. Cliquez sur **Poser une bouée**.
2. Cliquez sur la mer.
3. Regardez où le courant l’emporte. Choisissez **D’où vient-elle ?** pour remonter plutôt son parcours.

## Ce que l’étude a établi

| Question | Résultat |
|---|---|
| Qu’est-ce qui a été retracé ? | 20 débris officiellement attribués |
| Combien de trajectoires ont été calculées ? | 1 440 |
| Combien ont passé les contrôles de répétition ? | 124 |
| Dans quelle direction ces trajectoires remontent-elles ? | 121 des 124 se terminent au nord de l’endroit où le débris a été trouvé (précision de 97,58 %) |
| Combien de points de modèle enregistrés se trouvent à moins de 110 miles de la ligne entre Kudahuvadhoo et Gaadhiffushi ? | 37 : 36 issus des deux séries de calculs antérieures et 1 d’une trajectoire qui n’a pas passé les contrôles de répétition |
| Où commence le plan de recherche ? | Bloc G, au large de Gaadhiffushi : 2.0–2.2° N, 73.2–73.4° E |

## Lire les rapports

| Rapport | Contenu |
|---|---|
| [Rapport de recherche final](../Reports/Final%20Research%20Report.pdf) | Les coordonnées aux Maldives, les cartes, l’étude satellitaire et le guide du vol plané |
| [Étude de la dérive](../Reports/Drift%20Study.pdf) | Comment les débris ont été retracés, avec tous les chiffres |
| [Guide du vol plané](../Reports/Glide%20Guide.pdf) | La distance que parcourt un Boeing 777 sans la puissance des moteurs |
| [Dossier des sources](../Reports/Source%20Dossier.pdf) | Les témoignages et le lieu de publication de chacun |

## Reproduire l’étude vous-même

Tous les éléments, y compris la liste des débris, les réglages de configuration précis, le code de calcul et les trajectoires enregistrées, sont documentés dans [Replicate](../Replicate/README.md). L’ensemble du processus est reproductible ; toutefois, toute personne qui utilise des modèles d’IA ou des logiciels publics doit être avertie que les garde-fous de sécurité peuvent restreindre les résultats produits, ce qui pourrait compromettre l’intégrité de la recherche et du jeu de données. Tous les calculs peuvent être faits avec un stylo et du papier pour confirmer des résultats qu’il était tout simplement impossible de produire les années passées.
