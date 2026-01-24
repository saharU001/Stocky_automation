pipeline {
  agent any
  tools {
    nodejs 'nodejs'  // Assure-toi que le nom correspond à ta config Jenkins
  }
  stages {
    stage('Install dependencies') {
      steps {
        bat 'npm ci'
      }
    }
    stage('Run tests') {
      steps {
        bat 'npx cypress run'
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'cypress/reports/**', allowEmptyArchive: true
      publishHTML(target: [
        allowMissing: false,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'cypress/reports',
        reportFiles: 'mochawesome.html',
        reportName: 'Mochawesome Report'
      ])
    }
  }
}
