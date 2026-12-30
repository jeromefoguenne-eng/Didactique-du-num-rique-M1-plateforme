/**
 * =========================================================================
 * BACKEND GOOGLE APPS SCRIPT - DIDACTIQUE DU NUMÉRIQUE M1 (HECh)
 * =========================================================================
 * 
 * Ce script transforme votre compte Google Drive & Google Sheet en une API
 * sécurisée pour synchroniser la plateforme sur tous les appareils :
 * - Smartphones des étudiants (inscriptions, devoirs, quiz)
 * - Ordinateurs des étudiants (connexion nomade sans perte de données)
 * - PC portable et PC fixe de l'enseignant (suivi en temps réel)
 * 
 * PROCÉDURE D'INSTALLATION (Moins de 2 minutes) :
 * 1. Ouvrez https://script.google.com et cliquez sur "Nouveau projet"
 * 2. Renommez le projet : "Plateforme Didactique M1"
 * 3. Effacez le code existant et collez TOUT le contenu de ce fichier
 * 4. Cliquez sur "Déployer" (bouton bleu en haut à droite) > "Nouveau déploiement"
 * 5. Type : Cliquez sur l'engrenage > sélectionnez "Application Web"
 * 6. Configuration :
 *    - Description : "Version 1.0 Production"
 *    - Exécuter en tant que : "Moi" (votre compte Google)
 *    - Qui a accès : "Tout le monde" (Anyone)
 * 7. Cliquez sur "Déployer", autorisez l'accès Google, puis copiez l'URL générée
 *    (se terminant par /exec)
 * 8. Collez cette URL dans l'Espace Admin de votre plateforme !
 * =========================================================================
 */

var SPREADSHEET_NAME = "Didactique Numérique M1 - Données Plateforme";
var DRIVE_FOLDER_NAME = "Exercices étudiants Plateforme";

/**
 * Point d'entrée GET (Lecture / Synchronisation)
 */
function doGet(e) {
  try {
    var params = e ? e.parameter : {};
    var action = params.action || 'syncAll';

    if (action === 'getStudent') {
      var email = (params.email || '').trim().toLowerCase();
      var student = getStudentByEmail(email);
      return createJsonResponse({ status: "success", user: student });
    }

    if (action === 'getStudentData') {
      var email = (params.email || '').trim().toLowerCase();
      var aliasesCsv = (params.aliases || '').toString();
      var studentData = getStudentDataFromSheet(email, aliasesCsv);
      return createJsonResponse({ status: "success", data: studentData });
    }

    if (action === 'cleanupDuplicates') {
      var stats = cleanupDuplicateRows();
      return createJsonResponse({ status: "success", stats: stats, message: "Doublons nettoyés avec succès." });
    }

    if (action === 'getQuizAttempts') {
      var fullData = getFullDataFromSheet();
      return createJsonResponse({ status: "success", quizAttempts: fullData.quizAttempts || [] });
    }

    if (action === 'getFiles') {
      var fullData = getFullDataFromSheet();
      return createJsonResponse({ status: "success", submittedFiles: fullData.submittedFiles || [] });
    }

    if (action === 'syncAll') {
      var fullData = getFullDataFromSheet();
      return createJsonResponse({ status: "success", data: fullData });
    }

    return createJsonResponse({ status: "success", message: "API Didactique M1 en ligne." });
  } catch (err) {
    return createJsonResponse({ status: "error", message: err.toString() });
  }
}

/**
 * Point d'entrée POST (Écriture / Sauvegarde / Fusion)
 */
function doPost(e) {
  try {
    var body = {};
    if (e && e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    }
    var action = body.action || '';

    // 1. Synchronisation globale bidirectionnelle
    if (action === 'syncAll') {
      var mergedData = mergeAndSyncAll(body.state || {});
      return createJsonResponse({ status: "success", data: mergedData });
    }

    // 2. Recherche d'étudiant
    if (action === 'getStudent') {
      var email = (body.email || '').trim().toLowerCase();
      var student = getStudentByEmail(email);
      return createJsonResponse({ status: "success", user: student });
    }

    // 2b. Données ciblées d'un seul étudiant (rapide, sans charger toute la classe)
    if (action === 'getStudentData') {
      var email = (body.email || '').trim().toLowerCase();
      var aliasesCsv = Array.isArray(body.aliases) ? body.aliases.join(',') : (body.aliases || '').toString();
      var studentData = getStudentDataFromSheet(email, aliasesCsv);
      return createJsonResponse({ status: "success", data: studentData });
    }

    // 2c. Purge des doublons dans le tableur (batch rapide)
    if (action === 'cleanupDuplicates') {
      var stats = cleanupDuplicateRows();
      return createJsonResponse({ status: "success", stats: stats, message: "Doublons nettoyés avec succès." });
    }

    // 3. Inscription d'un nouvel étudiant
    if (action === 'registerStudent') {
      var savedUser = saveOrUpdateStudent(body.user);
      return createJsonResponse({ status: "success", user: savedUser });
    }

    // 4. Mise à jour d'étudiant (ex: mot de passe)
    if (action === 'updateStudent') {
      var updatedUser = saveOrUpdateStudent(body.user);
      return createJsonResponse({ status: "success", user: updatedUser });
    }

    // 4b. Suppression définitive d'un étudiant
    if (action === 'deleteStudent') {
      var delEmail = (body.email || '').trim().toLowerCase();
      var delSuccess = deleteStudentFromSheet(delEmail);
      return createJsonResponse({ status: "success", success: delSuccess, message: "Étudiant supprimé." });
    }

    // 5. Sauvegarde d'un devoir / texte d'exercice
    if (action === 'saveSubmission') {
      saveSubmissionToSheet(body.submission);
      return createJsonResponse({ status: "success", message: "Devoir enregistré." });
    }

    // 6. Sauvegarde d'un résultat de Quiz
    if (action === 'saveQuizAttempt') {
      saveQuizToSheet(body.quizAttempt);
      return createJsonResponse({ status: "success", message: "Quiz enregistré." });
    }

    // 7. Sauvegarde des échéances
    if (action === 'saveDeadlines') {
      saveDeadlinesToSheet(body.deadlines);
      return createJsonResponse({ status: "success", message: "Échéances synchronisées." });
    }

    // 8. Sauvegarde d'une évaluation certificative
    if (action === 'saveEvaluation') {
      saveEvaluationToSheet(body.email, body.evaluation);
      return createJsonResponse({ status: "success", message: "Évaluation synchronisée." });
    }

    // 8b. Sauvegarde d'une note / commentaire enseignant sur un exercice
    if (action === 'saveExerciseFeedback') {
      saveExerciseFeedbackToSheet(body.feedbackRecord || body);
      return createJsonResponse({ status: "success", message: "Note et commentaire enregistrés." });
    }

    // 9. Dépôt de fichier binaire (Word, PDF, ZIP) vers Google Drive
    if (action === 'uploadFile') {
      var fileResult = saveFileToDrive(body);
      return createJsonResponse(fileResult);
    }

    return createJsonResponse({ status: "error", message: "Action non reconnue : " + action });
  } catch (err) {
    return createJsonResponse({ status: "error", message: err.toString() });
  }
}

/**
 * Utilitaire pour formater la réponse JSON avec en-têtes CORS
 */
function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// =========================================================================
// GESTION DU TABLEUR GOOGLE SHEET (BASE DE DONNÉES)
// =========================================================================

function getOrCreateSpreadsheet() {
  // 1. Si le script est lié directement à un classeur
  try {
    var active = SpreadsheetApp.getActiveSpreadsheet();
    if (active && active.getSheetByName("Etudiants")) return active;
  } catch (e) {}

  // 2. Recherche parmi tous les classeurs portant le nom officiel (sélection du plus complet)
  var files = DriveApp.getFilesByName(SPREADSHEET_NAME);
  var bestSs = null;
  var maxRows = -1;

  while (files.hasNext()) {
    var f = files.next();
    try {
      var candidate = SpreadsheetApp.open(f);
      var uSheet = candidate.getSheetByName("Etudiants");
      var rows = uSheet ? uSheet.getLastRow() : 0;
      if (rows > maxRows) {
        maxRows = rows;
        bestSs = candidate;
      }
    } catch (e) {}
  }

  if (bestSs && maxRows > 1) {
    return bestSs;
  }

  // 3. Recherche élargie par mot-clé si aucun classeur n'avait de données
  try {
    var searchFiles = DriveApp.searchFiles('title contains "Didactique" and mimeType = "application/vnd.google-apps.spreadsheet"');
    while (searchFiles.hasNext()) {
      var sf = searchFiles.next();
      var candidate2 = SpreadsheetApp.open(sf);
      var uSheet2 = candidate2.getSheetByName("Etudiants");
      var rows2 = uSheet2 ? uSheet2.getLastRow() : 0;
      if (rows2 > maxRows) {
        maxRows = rows2;
        bestSs = candidate2;
      }
    }
    if (bestSs && maxRows > 1) return bestSs;
  } catch (e) {}

  if (bestSs) return bestSs;

  // 4. Création d'un nouveau tableur uniquement si aucun fichier n'existe
  var ss = SpreadsheetApp.create(SPREADSHEET_NAME);
  initSheetTabs(ss);
  return ss;
}

function initSheetTabs(ss) {
  // Onglet Étudiants
  var sheetUsers = ss.getSheetByName("Etudiants") || ss.insertSheet("Etudiants");
  if (sheetUsers.getLastRow() === 0) {
    sheetUsers.appendRow(["Email", "Prénom", "Nom", "MotDePasse", "MotDePasseDéfini", "DateInscription", "Statut", "DonnéesJSON"]);
    sheetUsers.getRange("A1:H1").setFontWeight("bold").setBackground("#e0f2fe");
  }

  // Onglet Devoirs
  var sheetSubs = ss.getSheetByName("Devoirs") || ss.insertSheet("Devoirs");
  if (sheetSubs.getLastRow() === 0) {
    sheetSubs.appendRow(["ID", "Email", "NomÉtudiant", "ExerciceID", "TitreExercice", "ContenuTexte", "DateDépôt"]);
    sheetSubs.getRange("A1:G1").setFontWeight("bold").setBackground("#fef08a");
  }

  // Onglet Fichiers Google Drive
  var sheetFiles = ss.getSheetByName("Fichiers") || ss.insertSheet("Fichiers");
  if (sheetFiles.getLastRow() === 0) {
    sheetFiles.appendRow(["ID", "Email", "NomÉtudiant", "ExerciceID", "NomFichier", "LienDrive", "DateDépôt"]);
    sheetFiles.getRange("A1:G1").setFontWeight("bold").setBackground("#dcfce7");
  }

  // Onglet Quiz
  var sheetQuiz = ss.getSheetByName("Quiz") || ss.insertSheet("Quiz");
  if (sheetQuiz.getLastRow() === 0) {
    sheetQuiz.appendRow(["Email", "NomÉtudiant", "QuizID", "Score", "Total", "Pourcentage", "DatePassage"]);
    sheetQuiz.getRange("A1:G1").setFontWeight("bold").setBackground("#f3e8ff");
  }

  // Onglet Échéances
  var sheetDeadlines = ss.getSheetByName("Echeances") || ss.insertSheet("Echeances");
  if (sheetDeadlines.getLastRow() === 0) {
    sheetDeadlines.appendRow(["ExerciceID", "DateÉchéance", "DateVerrouillage", "Bloquant", "Libellé"]);
    sheetDeadlines.getRange("A1:E1").setFontWeight("bold").setBackground("#fed7aa");
  }

  // Onglet Évaluations
  var sheetEval = ss.getSheetByName("Evaluations") || ss.insertSheet("Evaluations");
  if (sheetEval.getLastRow() === 0) {
    sheetEval.appendRow(["Email", "NomÉtudiant", "NoteTotal200", "Pilier1_100", "Pilier2_100", "Pilier3_30", "Commentaire", "DétailsJSON", "DateModif"]);
    sheetEval.getRange("A1:I1").setFontWeight("bold").setBackground("#fce7f3");
  }

  // Onglet Feedbacks Enseignant par Exercice
  var sheetFb = ss.getSheetByName("Feedbacks") || ss.insertSheet("Feedbacks");
  if (sheetFb.getLastRow() === 0) {
    sheetFb.appendRow(["Email", "ExerciceID", "Score", "MaxScore", "Feedback", "GradedAt", "Status", "NomÉtudiant", "TitreExercice"]);
    sheetFb.getRange("A1:I1").setFontWeight("bold").setBackground("#dbeafe");
  }

  // Supprimer la feuille par défaut si présente
  var defaultSheet = ss.getSheetByName("Feuille 1");
  if (defaultSheet && ss.getSheets().length > 1) {
    ss.deleteSheet(defaultSheet);
  }
}

function normalizeModuleIdGas(raw) {
  var s = (raw || '01-1').toString().trim();
  if (s.indexOf('GMT') !== -1 || s.indexOf('2026') !== -1 || s.indexOf('Jan') !== -1 || s.indexOf('Feb') !== -1 || s.indexOf('Mar') !== -1 || s.indexOf('Fév') !== -1) {
    var d = new Date(s);
    if (!isNaN(d.getTime())) {
      var day = d.getDate();
      var month = d.getMonth() + 1;
      s = (day < 10 ? '0' + day : '' + day) + '-' + month;
    }
  }
  var map = {
    '01-1': { id: '01-1', title: "1.1 Qu'est-ce qu'une compétence numérique ?" },
    '1.1': { id: '01-1', title: "1.1 Qu'est-ce qu'une compétence numérique ?" },
    '01-2': { id: '01-2', title: "1.2 L'éducation aux médias dans les compétences numériques" },
    '1.2': { id: '01-2', title: "1.2 L'éducation aux médias dans les compétences numériques" },
    '02-1': { id: '02-1', title: "2.1 Les quatre champs d'apprentissage du numérique" },
    '2.1': { id: '02-1', title: "2.1 Les quatre champs d'apprentissage du numérique" },
    '02-2': { id: '02-2', title: "2.2 La progression des apprentissages numériques" },
    '2.2': { id: '02-2', title: "2.2 La progression des apprentissages numériques" },
    '02-3': { id: '02-3', title: "2.3 Progression spiralaire" },
    '2.3': { id: '02-3', title: "2.3 Progression spiralaire" },
    '03-1': { id: '03-1', title: "3.1 La situation-problème et l'apprentissage par problème" },
    '3.1': { id: '03-1', title: "3.1 La situation-problème et l'apprentissage par problème" },
    '03-2': { id: '03-2', title: "3.2 L'apprentissage par projet" },
    '3.2': { id: '03-2', title: "3.2 L'apprentissage par projet" },
    '03-3': { id: '03-3', title: "3.3 L'apprentissage par investigation & enquête" },
    '3.3': { id: '03-3', title: "3.3 L'apprentissage par investigation & enquête" },
    '03-4': { id: '03-4', title: "3.4 Le défi pédagogique" },
    '3.4': { id: '03-4', title: "3.4 Le défi pédagogique" },
    '03-5': { id: '03-5', title: "3.5 La démarche de conception itérative" },
    '3.5': { id: '03-5', title: "3.5 La démarche de conception itérative" },
    '03-6': { id: '03-6', title: "3.6 Apprentissage expérientiel et peer learning" },
    '3.6': { id: '03-6', title: "3.6 Apprentissage expérientiel et peer learning" },
    '03-7': { id: '03-7', title: "3.7 L'enseignement à distance" },
    '3.7': { id: '03-7', title: "3.7 L'enseignement à distance" },
    '04-1': { id: '04-1', title: "4.1 Les éléments indispensables d'une préparation FMTTN" },
    '4.1': { id: '04-1', title: "4.1 Les éléments indispensables d'une préparation FMTTN" },
    '05': { id: '05', title: "5. Évaluer un cours de numérique" },
    '05-1': { id: '05-1', title: "6.1 Ludopédagogie & Édumédias" },
    '07': { id: '07', title: "6.3 La photographie & composition visuelle" },
    '08': { id: '08', title: "6.4 Créer des cartes et supports de jeu avec l'IA" },
    '09-1': { id: '09-1', title: "6.5 Fabriquer le plateau de jeu avec la découpeuse laser" },
    '09': { id: '09', title: "6.6 Concevoir les pions à l'imprimante 3D" },
    '10': { id: '10', title: "6.7 Concevoir une capsule vidéo" }
  };
  return map[s] || { id: s, title: 'Module ' + s };
}

function normalizeExerciseIdGas(rawId, rawTitle, rawFileName) {
  var s = (rawId || '').toString().trim();
  if (/^exercice-0[1-8]$/.test(s) || s === 'projet-jeu' || s === 'quiz') return s;
  var combined = (s + ' ' + (rawTitle || '') + ' ' + (rawFileName || '')).toLowerCase();
  if (combined.indexOf('exercice 1') !== -1 || combined.indexOf('exercice_1') !== -1 || combined.indexOf('atelier 1') !== -1 || combined.indexOf('exercice-01') !== -1 || combined.indexOf('diagnostic') !== -1) return 'exercice-01';
  if (combined.indexOf('exercice 2') !== -1 || combined.indexOf('exercice_2') !== -1 || combined.indexOf('atelier 2') !== -1 || combined.indexOf('exercice-02') !== -1 || combined.indexOf('confiance') !== -1) return 'exercice-02';
  if (combined.indexOf('exercice 3') !== -1 || combined.indexOf('exercice_3') !== -1 || combined.indexOf('atelier 3') !== -1 || combined.indexOf('exercice-03') !== -1 || combined.indexOf('guide') !== -1) return 'exercice-03';
  if (combined.indexOf('exercice 4') !== -1 || combined.indexOf('exercice_4') !== -1 || combined.indexOf('atelier 4') !== -1 || combined.indexOf('exercice-04') !== -1 || combined.indexOf('escape') !== -1) return 'exercice-04';
  if (combined.indexOf('exercice 5') !== -1 || combined.indexOf('exercice_5') !== -1 || combined.indexOf('atelier 5') !== -1 || combined.indexOf('exercice-05') !== -1 || combined.indexOf('réseaux sociaux') !== -1 || combined.indexOf('reseaux sociaux') !== -1) return 'exercice-05';
  if (combined.indexOf('exercice 6') !== -1 || combined.indexOf('exercice_6') !== -1 || combined.indexOf('atelier 6') !== -1 || combined.indexOf('exercice-06') !== -1 || combined.indexOf('itérative') !== -1 || combined.indexOf('iterative') !== -1) return 'exercice-06';
  if (combined.indexOf('exercice 7') !== -1 || combined.indexOf('exercice_7') !== -1 || combined.indexOf('atelier 7') !== -1 || combined.indexOf('exercice-07') !== -1 || combined.indexOf('hardware') !== -1 || combined.indexOf('peer') !== -1) return 'exercice-07';
  if (combined.indexOf('exercice 8') !== -1 || combined.indexOf('exercice_8') !== -1 || combined.indexOf('atelier 8') !== -1 || combined.indexOf('exercice-08') !== -1 || combined.indexOf('grille') !== -1) return 'exercice-08';
  if (/^exercice-(09|10|11|12|13|14|15|16|video)$/.test(s) || combined.indexOf('projet') !== -1 || combined.indexOf('etape_') !== -1 || combined.indexOf('regles_du_jeu') !== -1 || combined.indexOf('photographier') !== -1) return 'projet-jeu';
  return s || 'exercice-01';
}

// =========================================================================
// OPÉRATIONS CRUD SUR LES ÉTUDIANTS
// =========================================================================

function getStudentByEmail(email) {
  if (!email) return null;
  var ss = getOrCreateSpreadsheet();
  var sheet = ss.getSheetByName("Etudiants") || ss.insertSheet("Etudiants");
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return null;

  for (var i = 1; i < data.length; i++) {
    var row = data[i];
    if (row[0] && row[0].toString().trim().toLowerCase() === email) {
      if (row[7]) {
        try {
          return JSON.parse(row[7]);
        } catch (e) {}
      }
      return {
        email: row[0],
        firstName: row[1],
        lastName: row[2],
        password: row[3],
        passwordSet: row[4] === true || row[4] === "true",
        registeredAt: row[5],
        status: row[6] || 'active'
      };
    }
  }
  return null;
}

function saveOrUpdateStudent(user) {
  if (!user || !user.email) return null;
  var cleanEmail = user.email.trim().toLowerCase();
  var ss = getOrCreateSpreadsheet();
  var sheet = ss.getSheetByName("Etudiants") || ss.insertSheet("Etudiants");
  var data = sheet.getDataRange().getValues();

  var foundRow = -1;
  var existingPassword = '';
  var existingPasswordSet = false;
  var duplicateRows = [];

  for (var i = 1; i < data.length; i++) {
    if (data[i][0] && data[i][0].toString().trim().toLowerCase() === cleanEmail) {
      if (foundRow === -1) {
        foundRow = i + 1;
        existingPassword = (data[i][3] || '').toString().trim();
        existingPasswordSet = data[i][4] === true || data[i][4] === "true" || !!existingPassword;
      } else {
        // Collecte des doublons éventuels
        if (!existingPassword && data[i][3]) {
          existingPassword = (data[i][3] || '').toString().trim();
          existingPasswordSet = true;
        }
        duplicateRows.push(i + 1);
      }
    }
  }

  var incomingPass = (user.password || '').toString().trim();
  var finalPassword = incomingPass || existingPassword || '';
  var finalPasswordSet = user.passwordSet === true || (finalPassword !== '' && existingPasswordSet) || (finalPassword !== '' && incomingPass !== '');

  var finalUser = {
    id: user.id || ('user-' + new Date().getTime()),
    email: cleanEmail,
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    password: finalPassword,
    passwordSet: finalPasswordSet,
    registeredAt: user.registeredAt || new Date().toISOString(),
    status: user.status || 'active',
    role: user.role || 'student'
  };

  var rowValues = [
    cleanEmail,
    finalUser.firstName,
    finalUser.lastName,
    finalPassword,
    finalPasswordSet,
    finalUser.registeredAt,
    finalUser.status,
    JSON.stringify(finalUser)
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowValues.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }

  // Nettoyage des lignes en double de bas en haut
  for (var d = duplicateRows.length - 1; d >= 0; d--) {
    try {
      sheet.deleteRow(duplicateRows[d]);
    } catch (e) {}
  }

  return finalUser;
}

function deleteStudentFromSheet(email) {
  if (!email) return false;
  var cleanEmail = email.trim().toLowerCase();
  var ss = getOrCreateSpreadsheet();
  var sheet = ss.getSheetByName("Etudiants");
  if (!sheet || sheet.getLastRow() <= 1) return false;

  var data = sheet.getDataRange().getValues();
  for (var i = 1; i < data.length; i++) {
    if (data[i][0] && data[i][0].toString().trim().toLowerCase() === cleanEmail) {
      sheet.deleteRow(i + 1);
      return true;
    }
  }
  return false;
}

// =========================================================================
// OPÉRATIONS CRUD SUR LES DEVOIRS, QUIZ, ÉCHÉANCES & ÉVALUATIONS
// =========================================================================

function saveSubmissionToSheet(sub) {
  if (!sub || !sub.userEmail) return;
  var ss = getOrCreateSpreadsheet();
  var sheet = ss.getSheetByName("Devoirs") || ss.insertSheet("Devoirs");
  var data = sheet.getDataRange().getValues();

  var cleanEmail = sub.userEmail.trim().toLowerCase();
  var exId = normalizeExerciseIdGas(sub.exerciseId, sub.exerciseTitle, '');

  var foundRow = -1;
  for (var i = 1; i < data.length; i++) {
    var rowEx = normalizeExerciseIdGas(data[i][3], data[i][4], '');
    if (data[i][1] && data[i][1].toString().trim().toLowerCase() === cleanEmail && rowEx === exId) {
      foundRow = i + 1;
      break;
    }
  }

  var rowData = [
    sub.id || Utilities.getUuid(),
    cleanEmail,
    sub.userName || '',
    exId,
    sub.exerciseTitle || '',
    sub.answer || sub.content || '',
    sub.submittedAt || new Date().toISOString()
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowData.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }
}

function saveQuizToSheet(q) {
  if (!q || !q.userEmail) return;
  var ss = getOrCreateSpreadsheet();
  var sheet = ss.getSheetByName("Quiz") || ss.insertSheet("Quiz");
  var cleanEmail = q.userEmail.trim().toLowerCase();
  var normMod = normalizeModuleIdGas(q.quizId || q.moduleId || '01-1');
  var qId = normMod.id;
  var scr = Number(q.score) || 0;
  var tot = Number(q.totalQuestions || q.totalPoints) || 10;
  var pct = Number(q.percentage) || (tot > 0 ? Math.round((scr / tot) * 100) : 0);
  var dt = q.completedAt || q.submittedAt || new Date().toISOString().replace('T', ' ').substring(0, 16);
  var ansJson = q.answersJson || (q.answers ? JSON.stringify(q.answers) : '');

  // UPSERT strict : 1 seule ligne par (email, moduleId)
  var data = sheet.getDataRange().getValues();
  var foundRow = -1;
  for (var i = 1; i < data.length; i++) {
    var r = data[i];
    if (!r[0]) continue;
    var rowEmail = r[0].toString().trim().toLowerCase();
    var rowMod = normalizeModuleIdGas(r[2]).id;
    if (rowEmail === cleanEmail && rowMod === qId) {
      foundRow = i + 1;
      // Garder les réponses si le nouvel envoi n'en a pas
      if ((!ansJson || ansJson === '[]') && r[7]) {
        ansJson = r[7].toString();
      }
      break;
    }
  }

  var rowData = [
    cleanEmail,
    q.userName || '',
    "'" + qId,
    scr,
    tot,
    pct,
    dt,
    ansJson
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowData.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }
}

function saveExerciseFeedbackToSheet(fb) {
  if (!fb || !fb.userEmail || !fb.exerciseId) return;
  var ss = getOrCreateSpreadsheet();
  var sheet = ss.getSheetByName("Feedbacks") || ss.insertSheet("Feedbacks");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Email", "ExerciceID", "Score", "MaxScore", "Feedback", "GradedAt", "Status", "NomÉtudiant", "TitreExercice"]);
  }
  var cleanEmail = fb.userEmail.trim().toLowerCase();
  var exId = normalizeExerciseIdGas(fb.exerciseId, fb.exerciseTitle, '');
  var data = sheet.getDataRange().getValues();
  var foundRow = -1;
  for (var i = 1; i < data.length; i++) {
    if (data[i][0] && data[i][0].toString().trim().toLowerCase() === cleanEmail &&
        normalizeExerciseIdGas(data[i][1], '', '') === exId) {
      foundRow = i + 1;
      break;
    }
  }
  var rowData = [
    cleanEmail,
    exId,
    (fb.score !== undefined && fb.score !== null) ? Number(fb.score) : '',
    Number(fb.maxScore) || (exId === 'projet-jeu' ? 100 : 10),
    fb.feedback || '',
    fb.gradedAt || new Date().toISOString().replace('T', ' ').substring(0, 16),
    fb.status || 'graded',
    fb.userName || '',
    fb.exerciseTitle || exId
  ];
  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowData.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }
}

function saveDeadlinesToSheet(deadlines) {
  if (!deadlines) return;
  var ss = getOrCreateSpreadsheet();
  var sheet = ss.getSheetByName("Echeances") || ss.insertSheet("Echeances");
  sheet.clearContents();
  sheet.appendRow(["ExerciceID", "DateÉchéance", "DateVerrouillage", "Bloquant", "Libellé"]);
  sheet.getRange("A1:E1").setFontWeight("bold").setBackground("#fed7aa");

  Object.keys(deadlines).forEach(function(exId) {
    var d = deadlines[exId];
    if (d) {
      var dueDate = d.deadline || d.dueDate || '';
      var label = d.deadlineLabel || d.label || '';
      sheet.appendRow([
        exId,
        dueDate,
        d.hardDueDate || '',
        d.isBlocking === true,
        label
      ]);
    }
  });
}

function saveEvaluationToSheet(email, ev) {
  if (!email || !ev) return;
  var cleanEmail = email.trim().toLowerCase();
  var ss = getOrCreateSpreadsheet();
  var sheet = ss.getSheetByName("Evaluations") || ss.insertSheet("Evaluations");
  var data = sheet.getDataRange().getValues();

  var foundRow = -1;
  for (var i = 1; i < data.length; i++) {
    if (data[i][0] && data[i][0].toString().trim().toLowerCase() === cleanEmail) {
      foundRow = i + 1;
      break;
    }
  }

  var rowData = [
    cleanEmail,
    ev.studentName || '',
    ev.total200 || 0,
    (ev.pillar1 ? ev.pillar1.total : 0),
    (ev.pillar2 ? ev.pillar2.total : 0),
    (ev.pillar3 ? ev.pillar3.total : 0),
    ev.feedback || '',
    JSON.stringify(ev),
    new Date().toISOString()
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowData.length).setValues([rowData]);
  } else {
    sheet.appendRow(rowData);
  }
}

// =========================================================================
// SYNCHRONISATION GLOBALE & EXTRACTION COMPLÈTE
// =========================================================================

function getFullDataFromSheet() {
  var ss = getOrCreateSpreadsheet();

  // 1. Étudiants (Dédupliqués et protégés contre la perte de mot de passe)
  var users = [];
  var usersMap = {};
  var sheetUsers = ss.getSheetByName("Etudiants");
  if (sheetUsers && sheetUsers.getLastRow() > 1) {
    var dataU = sheetUsers.getDataRange().getValues();
    for (var i = 1; i < dataU.length; i++) {
      var r = dataU[i];
      var uObj = null;
      if (r[7]) {
        try { uObj = JSON.parse(r[7]); } catch (e) {}
      }
      if (!uObj && r[0]) {
        uObj = {
          email: r[0],
          firstName: r[1],
          lastName: r[2],
          password: r[3],
          passwordSet: r[4] === true || r[4] === "true",
          registeredAt: r[5],
          status: r[6] || 'active'
        };
      }
      if (uObj && uObj.email) {
        var key = uObj.email.toString().trim().toLowerCase();
        var incomingPass = (uObj.password && uObj.password.toString().trim()) || (r[3] ? r[3].toString().trim() : '');
        var incomingPSet = uObj.passwordSet === true || uObj.passwordSet === "true" || r[4] === true || r[4] === "true" || !!incomingPass;
        if (!usersMap[key]) {
          usersMap[key] = Object.assign({}, uObj, {
            email: key,
            password: incomingPass,
            passwordSet: incomingPSet
          });
        } else {
          // Fusionner intelligemment sans écraser le mot de passe existant
          var curPass = usersMap[key].password || '';
          var curPSet = usersMap[key].passwordSet === true;
          var finalPass = incomingPass || curPass;
          var finalPSet = incomingPSet || curPSet || !!finalPass;
          usersMap[key] = Object.assign({}, usersMap[key], uObj, {
            email: key,
            password: finalPass,
            passwordSet: finalPSet
          });
        }
      }
    }
    for (var k in usersMap) {
      users.push(usersMap[k]);
    }
  }

  // 2. Devoirs
  var submissions = [];
  var sheetSubs = ss.getSheetByName("Devoirs");
  if (sheetSubs && sheetSubs.getLastRow() > 1) {
    var dataS = sheetSubs.getDataRange().getValues();
    for (var j = 1; j < dataS.length; j++) {
      var s = dataS[j];
      if (s[1] && s[3]) {
        submissions.push({
          id: s[0],
          userEmail: s[1],
          userName: s[2],
          exerciseId: s[3],
          exerciseTitle: s[4],
          content: s[5],
          submittedAt: s[6]
        });
      }
    }
  }

  // 3. Échéances
  var deadlines = {};
  var sheetD = ss.getSheetByName("Echeances");
  if (sheetD && sheetD.getLastRow() > 1) {
    var dataD = sheetD.getDataRange().getValues();
    for (var k = 1; k < dataD.length; k++) {
      var d = dataD[k];
      if (d[0] && d[1]) {
        deadlines[d[0]] = {
          exerciseId: d[0],
          deadline: d[1] || '',
          dueDate: d[1] || '',
          deadlineLabel: d[4] || '',
          hardDueDate: d[2] || null,
          isBlocking: d[3] === true || d[3] === "true",
          label: d[4] || ''
        };
      }
    }
  }

  // 4. Évaluations
  var evaluations = {};
  var sheetE = ss.getSheetByName("Evaluations");
  if (sheetE && sheetE.getLastRow() > 1) {
    var dataE = sheetE.getDataRange().getValues();
    for (var m = 1; m < dataE.length; m++) {
      var ev = dataE[m];
      if (ev[0] && ev[7]) {
        try {
          evaluations[ev[0]] = JSON.parse(ev[7]);
        } catch (e) {}
      }
    }
  }

  // 5. Quiz passés par les étudiants (Dédupliqués en mémoire par email::moduleId)
  var quizAttemptsMap = {};
  var sheetQuiz = ss.getSheetByName("Quiz");
  if (sheetQuiz && sheetQuiz.getLastRow() > 1) {
    var dataQ = sheetQuiz.getDataRange().getValues();
    for (var qIdx = 1; qIdx < dataQ.length; qIdx++) {
      var qr = dataQ[qIdx];
      if (!qr[0]) continue;
      var qEmail = qr[0].toString().trim().toLowerCase();
      var ans = [];
      if (qr[7]) {
        try { ans = JSON.parse(qr[7]); } catch (e) {}
      }
      var normMod = normalizeModuleIdGas(qr[2]);
      var mId = normMod.id;
      var mTitle = normMod.title;
      var qDateStr = '';
      try {
        qDateStr = qr[6] ? new Date(qr[6]).toISOString().replace('T', ' ').substring(0, 16) : '';
      } catch (e) {
        qDateStr = String(qr[6] || '');
      }
      if (!qDateStr) qDateStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

      var qObj = {
        id: 'quiz-cloud-' + qEmail.replace(/[^a-z0-9]/g, '') + '-' + mId,
        userEmail: qEmail,
        userName: qr[1] || '',
        moduleId: mId,
        quizId: mId,
        moduleTitle: mTitle,
        score: Number(qr[3]) || 0,
        totalPoints: Number(qr[4]) || 0,
        totalQuestions: Number(qr[4]) || 0,
        percentage: Number(qr[5]) || 0,
        submittedAt: qDateStr,
        answers: Array.isArray(ans) ? ans : [],
        evaluationType: 'diagnostic'
      };

      var qKey = qEmail + '::' + mId;
      var prevQ = quizAttemptsMap[qKey];
      if (!prevQ) {
        quizAttemptsMap[qKey] = qObj;
      } else {
        if (qObj.submittedAt >= prevQ.submittedAt || qObj.percentage > prevQ.percentage) {
          if ((!qObj.answers || qObj.answers.length === 0) && prevQ.answers && prevQ.answers.length > 0) {
            qObj.answers = prevQ.answers;
          }
          quizAttemptsMap[qKey] = qObj;
        } else if ((!prevQ.answers || prevQ.answers.length === 0) && qObj.answers && qObj.answers.length > 0) {
          prevQ.answers = qObj.answers;
        }
      }
    }
  }
  var quizAttempts = [];
  for (var qk in quizAttemptsMap) {
    quizAttempts.push(quizAttemptsMap[qk]);
  }

  // 6. Fichiers déposés par les étudiants (Google Drive, dédupliqués par email::exerciseId)
  var filesMap = {};
  var sheetF = ss.getSheetByName("Fichiers");
  if (sheetF && sheetF.getLastRow() > 1) {
    var dataF = sheetF.getDataRange().getValues();
    for (var fIdx = 1; fIdx < dataF.length; fIdx++) {
      var fr = dataF[fIdx];
      if (!fr[1]) continue;
      var fEmail = (fr[1] || '').toString().trim().toLowerCase();
      var exId = normalizeExerciseIdGas(fr[3], '', fr[4]);
      var fDateStr = '';
      try {
        fDateStr = fr[6] ? new Date(fr[6]).toISOString().replace('T', ' ').substring(0, 16) : '';
      } catch (e) {
        fDateStr = String(fr[6] || '');
      }
      if (!fDateStr) fDateStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

      var fObj = {
        id: (fr[0] || ('file-' + fIdx)).toString(),
        userEmail: fEmail,
        userName: fr[2] || '',
        exerciseId: exId,
        exerciseTitle: fr[3] || exId,
        originalFileName: fr[4] || 'Document.pdf',
        formattedFileName: fr[4] || 'Document.pdf',
        driveUrl: fr[5] || '',
        submittedAt: fDateStr,
        driveSynced: true
      };
      var fKey = fEmail + '::' + exId;
      var prevF = filesMap[fKey];
      if (!prevF || fObj.submittedAt >= prevF.submittedAt) {
        filesMap[fKey] = fObj;
      }
    }
  }
  var submittedFiles = [];
  for (var fk in filesMap) {
    submittedFiles.push(filesMap[fk]);
  }

  // 7. Feedbacks Enseignant par exercice
  var exerciseFeedbacks = {};
  var sheetFb = ss.getSheetByName("Feedbacks");
  if (sheetFb && sheetFb.getLastRow() > 1) {
    var dataFb = sheetFb.getDataRange().getValues();
    for (var fbIdx = 1; fbIdx < dataFb.length; fbIdx++) {
      var fbr = dataFb[fbIdx];
      if (fbr[0] && fbr[1]) {
        var fbEmail = fbr[0].toString().trim().toLowerCase();
        var fbEx = normalizeExerciseIdGas(fbr[1], '', '');
        var fbKey = fbEmail + '_' + fbEx;
        exerciseFeedbacks[fbKey] = {
          userEmail: fbEmail,
          userName: fbr[7] || fbEmail,
          exerciseId: fbEx,
          exerciseTitle: fbr[8] || fbEx,
          score: (fbr[2] !== '' && fbr[2] !== null && fbr[2] !== undefined) ? Number(fbr[2]) : undefined,
          maxScore: Number(fbr[3]) || (fbEx === 'projet-jeu' ? 100 : 10),
          feedback: fbr[4] || '',
          gradedAt: fbr[5] || '',
          status: fbr[6] || 'graded'
        };
      }
    }
  }

  return {
    users: users,
    submissions: submissions,
    deadlines: deadlines,
    evaluations: evaluations,
    exerciseFeedbacks: exerciseFeedbacks,
    quizAttempts: quizAttempts,
    submittedFiles: submittedFiles
  };
}

/**
 * Route légère pour l'Espace Membre Étudiant : renvoie uniquement les données de l'étudiant connecté
 */
function getStudentDataFromSheet(email, aliasesCsv) {
  var allowed = {};
  if (email) allowed[email.trim().toLowerCase()] = true;
  if (aliasesCsv) {
    aliasesCsv.split(',').forEach(function(a) {
      var clean = a.trim().toLowerCase();
      if (clean) allowed[clean] = true;
    });
  }
  var full = getFullDataFromSheet();
  var matchedUser = null;
  (full.users || []).forEach(function(u) {
    if (u.email && allowed[u.email.toLowerCase()]) matchedUser = u;
  });

  var subs = (full.submissions || []).filter(function(s) {
    return s.userEmail && allowed[s.userEmail.toLowerCase()];
  });
  var quizzes = (full.quizAttempts || []).filter(function(q) {
    return q.userEmail && allowed[q.userEmail.toLowerCase()];
  });
  var files = (full.submittedFiles || []).filter(function(f) {
    return f.userEmail && allowed[f.userEmail.toLowerCase()];
  });
  var evals = {};
  for (var em in (full.evaluations || {})) {
    if (allowed[em.toLowerCase()]) evals[em.toLowerCase()] = full.evaluations[em];
  }
  var fbs = {};
  for (var fbKey in (full.exerciseFeedbacks || {})) {
    var fb = full.exerciseFeedbacks[fbKey];
    if (fb && fb.userEmail && allowed[fb.userEmail.toLowerCase()]) {
      fbs[fbKey] = fb;
    }
  }

  return {
    users: matchedUser ? [matchedUser] : [],
    submissions: subs,
    deadlines: full.deadlines || {},
    evaluations: evals,
    exerciseFeedbacks: fbs,
    quizAttempts: quizzes,
    submittedFiles: files
  };
}

/**
 * Purge batch ultra-rapide des doublons dans les onglets Quiz, Fichiers et Devoirs
 */
function cleanupDuplicateRows() {
  var ss = getOrCreateSpreadsheet();
  var stats = { quizBefore: 0, quizAfter: 0, filesBefore: 0, filesAfter: 0 };

  // 1. Nettoyage Quiz par réécriture batch (évite le timeout de deleteRow en boucle)
  var sheetQuiz = ss.getSheetByName("Quiz");
  if (sheetQuiz && sheetQuiz.getLastRow() > 1) {
    var qData = sheetQuiz.getDataRange().getValues();
    stats.quizBefore = qData.length - 1;
    var qMap = {};
    for (var i = 1; i < qData.length; i++) {
      var r = qData[i];
      if (!r[0]) continue;
      var em = r[0].toString().trim().toLowerCase();
      var mod = normalizeModuleIdGas(r[2]).id;
      var key = em + '::' + mod;
      var dtStr = '';
      try { dtStr = r[6] ? new Date(r[6]).toISOString().replace('T', ' ').substring(0, 16) : ''; } catch (e) { dtStr = String(r[6] || ''); }
      var ans = (r[7] || '').toString();
      var scr = Number(r[3]) || 0;
      var rowOut = [em, r[1] || '', "'" + mod, scr, Number(r[4]) || 0, Number(r[5]) || 0, dtStr || r[6] || '', ans];
      if (!qMap[key]) {
        qMap[key] = { row: rowOut, dt: dtStr, scr: scr, hasAns: ans.length > 2 };
      } else {
        var prev = qMap[key];
        if (dtStr > prev.dt || (dtStr === prev.dt && scr > prev.scr) || (!prev.hasAns && ans.length > 2)) {
          if (ans.length <= 2 && prev.hasAns) rowOut[7] = prev.row[7];
          qMap[key] = { row: rowOut, dt: dtStr, scr: scr, hasAns: rowOut[7].length > 2 };
        }
      }
    }
    var cleanQRows = [["Email", "NomÉtudiant", "QuizID", "Score", "Total", "Pourcentage", "DatePassage", "RéponsesJSON"]];
    for (var k in qMap) cleanQRows.push(qMap[k].row);
    stats.quizAfter = cleanQRows.length - 1;
    sheetQuiz.clearContents();
    sheetQuiz.getRange(1, 1, cleanQRows.length, 8).setValues(cleanQRows);
    sheetQuiz.getRange("A1:H1").setFontWeight("bold").setBackground("#f3e8ff");
  }

  // 2. Nettoyage Fichiers
  var sheetF = ss.getSheetByName("Fichiers");
  if (sheetF && sheetF.getLastRow() > 1) {
    var fData = sheetF.getDataRange().getValues();
    stats.filesBefore = fData.length - 1;
    var fMap = {};
    for (var j = 1; j < fData.length; j++) {
      var fr = fData[j];
      if (!fr[1]) continue;
      var fem = fr[1].toString().trim().toLowerCase();
      var fex = normalizeExerciseIdGas(fr[3], '', fr[4]);
      var fkey = fem + '::' + fex;
      var fdt = '';
      try { fdt = fr[6] ? new Date(fr[6]).toISOString() : ''; } catch (e) { fdt = String(fr[6] || ''); }
      var fOut = [fr[0] || Utilities.getUuid(), fem, fr[2] || '', fex, fr[4] || '', fr[5] || '', fr[6] || ''];
      if (!fMap[fkey] || fdt >= fMap[fkey].dt) {
        fMap[fkey] = { row: fOut, dt: fdt };
      }
    }
    var cleanFRows = [["ID", "Email", "NomÉtudiant", "ExerciceID", "NomFichier", "LienDrive", "DateDépôt"]];
    for (var fk in fMap) cleanFRows.push(fMap[fk].row);
    stats.filesAfter = cleanFRows.length - 1;
    sheetF.clearContents();
    sheetF.getRange(1, 1, cleanFRows.length, 7).setValues(cleanFRows);
    sheetF.getRange("A1:G1").setFontWeight("bold").setBackground("#dcfce7");
  }

  return stats;
}

function mergeAndSyncAll(incomingState) {
  var remote = getFullDataFromSheet();

  // Fusion des étudiants
  var mergedUsersMap = {};
  (remote.users || []).forEach(function(u) { if (u.email) mergedUsersMap[u.email.toLowerCase()] = u; });
  (incomingState.users || []).forEach(function(u) {
    if (u.email) {
      var em = u.email.toLowerCase();
      var incomingPass = (u.password || '').toString().trim();
      if (!mergedUsersMap[em]) {
        mergedUsersMap[em] = u;
        saveOrUpdateStudent(u);
      } else {
        // Mettre à jour si mot de passe configuré localement et absent du serveur
        var remotePass = (mergedUsersMap[em].password || '').toString().trim();
        if ((u.passwordSet || incomingPass) && (!mergedUsersMap[em].passwordSet || !remotePass)) {
          mergedUsersMap[em] = Object.assign({}, mergedUsersMap[em], u, {
            password: incomingPass || remotePass,
            passwordSet: true
          });
          saveOrUpdateStudent(mergedUsersMap[em]);
        }
      }
    }
  });

  // Fusion des devoirs
  var mergedSubsMap = {};
  (remote.submissions || []).forEach(function(s) { mergedSubsMap[s.userEmail + '::' + s.exerciseId] = s; });
  (incomingState.submissions || []).forEach(function(s) {
    var key = s.userEmail + '::' + s.exerciseId;
    if (!mergedSubsMap[key]) {
      mergedSubsMap[key] = s;
      saveSubmissionToSheet(s);
    }
  });

  // Fusion des quiz (uniquement les nouveaux ou plus complets, via index mémoire)
  if (incomingState.quizAttempts && incomingState.quizAttempts.length > 0) {
    var existingQMap = {};
    (remote.quizAttempts || []).forEach(function(rq) {
      if (rq && rq.userEmail) {
        existingQMap[rq.userEmail.toLowerCase() + '::' + normalizeModuleIdGas(rq.moduleId || rq.quizId).id] = rq;
      }
    });
    incomingState.quizAttempts.forEach(function(q) {
      if (!q || !q.userEmail) return;
      var qKey = q.userEmail.trim().toLowerCase() + '::' + normalizeModuleIdGas(q.moduleId || q.quizId).id;
      if (!existingQMap[qKey]) {
        saveQuizToSheet(q);
        existingQMap[qKey] = q;
      }
    });
  }

  // Fusion des feedbacks enseignant par exercice (mise à jour si nouveau ou plus récent)
  if (incomingState.exerciseFeedbacks && typeof incomingState.exerciseFeedbacks === 'object') {
    Object.keys(incomingState.exerciseFeedbacks).forEach(function(fbKey) {
      var fb = incomingState.exerciseFeedbacks[fbKey];
      if (!fb || !fb.userEmail || !fb.exerciseId) return;
      var remFb = remote.exerciseFeedbacks ? remote.exerciseFeedbacks[fbKey] : null;
      if (!remFb || (fb.gradedAt && (!remFb.gradedAt || String(fb.gradedAt) > String(remFb.gradedAt)))) {
        saveExerciseFeedbackToSheet(fb);
      }
    });
  }

  // Fusion des évaluations globales (mise à jour si nouvelle ou encodage plus récent)
  if (incomingState.evaluations && typeof incomingState.evaluations === 'object') {
    Object.keys(incomingState.evaluations).forEach(function(evEmail) {
      var ev = incomingState.evaluations[evEmail];
      if (!ev) return;
      var remEv = remote.evaluations ? remote.evaluations[evEmail] : null;
      if (!remEv || (ev.encodedAt && (!remEv.encodedAt || String(ev.encodedAt) > String(remEv.encodedAt)))) {
        saveEvaluationToSheet(evEmail, ev);
      }
    });
  }

  // Fusion des métadonnées de fichiers (avec normalisation d'ID)
  if (incomingState.submittedFiles && incomingState.submittedFiles.length > 0) {
    var ss = getOrCreateSpreadsheet();
    var sheetF = ss.getSheetByName("Fichiers") || ss.insertSheet("Fichiers");
    var existingFData = sheetF.getDataRange().getValues();
    var existingFMap = {};
    for (var f = 1; f < existingFData.length; f++) {
      if (existingFData[f][1] && existingFData[f][3]) {
        var normExistingEx = normalizeExerciseIdGas(existingFData[f][3], '', existingFData[f][4]);
        existingFMap[existingFData[f][1].toString().trim().toLowerCase() + '::' + normExistingEx] = f + 1;
      }
    }
    incomingState.submittedFiles.forEach(function(file) {
      if (file && file.userEmail && file.exerciseId) {
        var normEx = normalizeExerciseIdGas(file.exerciseId, file.exerciseTitle, file.formattedFileName || file.originalFileName);
        var key = file.userEmail.trim().toLowerCase() + '::' + normEx;
        if (!existingFMap[key]) {
          sheetF.appendRow([
            file.id || Utilities.getUuid(),
            file.userEmail.trim().toLowerCase(),
            file.userName || '',
            normEx,
            file.formattedFileName || file.originalFileName || 'Document',
            file.driveUrl || '',
            file.submittedAt || new Date().toISOString()
          ]);
          existingFMap[key] = sheetF.getLastRow();
        }
      }
    });
  }

  // Échéances : si présentes dans incomingState avec au moins une date, les sauvegarder
  if (incomingState.deadlines && Object.keys(incomingState.deadlines).length > 0) {
    var hasValidDeadline = Object.keys(incomingState.deadlines).some(function(k) {
      var item = incomingState.deadlines[k];
      return item && (item.deadline || item.dueDate);
    });
    if (hasValidDeadline) {
      saveDeadlinesToSheet(incomingState.deadlines);
      remote.deadlines = incomingState.deadlines;
    }
  }

  return getFullDataFromSheet();
}

// =========================================================================
// GESTION DU DÉPÔT DE FICHIERS DANS GOOGLE DRIVE
// =========================================================================

function saveFileToDrive(data) {
  if (!data || !data.base64Data || !data.fileName) {
    return { status: "error", message: "base64Data et fileName requis." };
  }

  // 1. Récupération ou création du dossier cible principal
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  var targetFolder = folders.hasNext() ? folders.next() : DriveApp.createFolder(DRIVE_FOLDER_NAME);

  // 1b. Récupération ou création du sous-dossier par nom d'étudiant
  var studentFolderName = (data.studentName || data.studentEmail || "Etudiant_Inconnu").toString().trim();
  studentFolderName = studentFolderName.replace(/[\/\\:*?"<>|]/g, '_');
  var studentFolders = targetFolder.getFoldersByName(studentFolderName);
  var studentFolder = studentFolders.hasNext() ? studentFolders.next() : targetFolder.createFolder(studentFolderName);

  // 2. Décodage base64 et création du fichier dans le dossier de l'étudiant
  var cleanBase64 = data.base64Data.indexOf(',') > -1 ? data.base64Data.split(',')[1] : data.base64Data;
  var decoded = Utilities.base64Decode(cleanBase64);
  var mime = data.mimeType || 'application/octet-stream';
  var blob = Utilities.newBlob(decoded, mime, data.fileName);
  var file = studentFolder.createFile(blob);

  // 3. Enregistrement / Mise à jour (UPSERT) dans l'onglet "Fichiers" du tableur
  var ss = getOrCreateSpreadsheet();
  var sheetFiles = ss.getSheetByName("Fichiers") || ss.insertSheet("Fichiers");
  var cleanEmail = (data.studentEmail || '').toString().trim().toLowerCase();
  var exId = normalizeExerciseIdGas(data.exerciseId || data.exerciseTitle || '', data.exerciseTitle || '', data.fileName || '');
  var fData = sheetFiles.getDataRange().getValues();
  var foundRow = -1;
  for (var i = 1; i < fData.length; i++) {
    if (fData[i][1] && fData[i][1].toString().trim().toLowerCase() === cleanEmail &&
        normalizeExerciseIdGas(fData[i][3], '', fData[i][4]) === exId) {
      foundRow = i + 1;
      break;
    }
  }
  var rowValues = [
    file.getId(),
    cleanEmail,
    data.studentName || '',
    exId,
    data.fileName,
    file.getUrl(),
    new Date().toISOString().replace('T', ' ').substring(0, 16)
  ];
  if (foundRow > 0) {
    sheetFiles.getRange(foundRow, 1, 1, rowValues.length).setValues([rowValues]);
  } else {
    sheetFiles.appendRow(rowValues);
  }

  return {
    status: "success",
    fileId: file.getId(),
    fileUrl: file.getUrl(),
    message: "Fichier enregistré avec succès dans Google Drive !"
  };
}
