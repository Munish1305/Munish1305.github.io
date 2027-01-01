// The first three are shown on the home page.
// Client, company, supplier and internal system names must stay out of this file (NDA).
export const workflows = [
  {
    slug: 'sales-leads',
    title: 'Sales leads',
    summary: 'New leads are checked by AI, filled in with company and contact details, and sent to the sales team chat.',
    area: 'Sales',
    tools: [
      'n8n',
      'Webhooks',
      'AI models',
      'API integrations',
      'Google Sheets',
      'Team chat'
    ],
    flow: [
      {
        title: 'New lead',
        detail: 'A webhook sends it in'
      },
      {
        title: 'Check and enrich',
        detail: 'Fit, duplicates, company and contacts'
      },
      {
        title: 'Team chat alert',
        detail: 'With a priority, ready to follow up'
      }
    ],
    problem: [
      'New leads arrive all day. Someone had to read each one, decide if it was a good fit, look up the company and find the right person to contact.'
    ],
    how: [
      {
        text: 'A webhook starts the workflow when a new lead arrives. It first checks whether the lead is already saved, so the same one isn’t worked on twice.'
      },
      {
        text: 'An AI step then reads the lead and decides if it fits. Leads that don’t fit stop there. For the rest, the workflow looks up the company, finds the people most likely to be responsible and adds their contact details.'
      },
      {
        text: 'Each lead gets a high, medium or low priority, based on how complete its details are. It is saved to the database and a sheet, and an alert goes to the sales team chat.'
      }
    ],
    features: [
      'Skips leads that are already saved',
      'Uses AI to check whether a lead fits',
      'Adds company and contact details',
      'Widens the search if no suitable contact is found at first',
      'Sets a priority and alerts the sales team'
    ],
    result: 'The sales team sees leads that are already checked, with the company, contact and priority in one message.'
  },
  {
    slug: 'pre-sales-handover',
    title: 'Pre-sales handover',
    summary: 'One request from a deal sets up the folders, task and private chat thread the pre-sales team needs.',
    area: 'Sales and pre-sales',
    tools: [
      'n8n',
      'Webhooks',
      'CRM',
      'Google Drive',
      'Team chat'
    ],
    flow: [
      {
        title: 'Deal needs input',
        detail: 'The CRM sends the request'
      },
      {
        title: 'Set up the job',
        detail: 'Folders, access and a task'
      },
      {
        title: 'Team can start',
        detail: 'In a private thread with every link'
      }
    ],
    problem: [
      'When a deal needed pre-sales work, someone had to create the folders, share them, add a task, open a chat thread and send the links around by hand.'
    ],
    how: [
      {
        text: 'The CRM sends the deal to n8n. The workflow gets the details of the deal and the salesperson, then creates a Google Drive folder with subfolders for requirements, proposals, estimates and contracts.'
      },
      {
        text: 'It gives the right people access and creates a task with the deadline. Then it opens a private chat thread and tags everyone involved.'
      },
      {
        text: 'The first message in the thread has the dates and all the links. The same links are added as a note on the deal, so they can be found from either place.'
      }
    ],
    features: [
      'Creates the folder and its subfolders',
      'Gives access to the right people',
      'Creates the task with its deadline',
      'Opens a private chat thread and tags the team',
      'Adds every link to the deal'
    ],
    result: 'Every pre-sales job starts with the same setup, and nobody has to build it by hand.'
  },
  {
    slug: 'hiring',
    title: 'Hiring',
    summary: 'Three workflows help the hiring team review applications, prepare interviews and write feedback.',
    area: 'Recruitment',
    tools: [
      'n8n',
      'n8n forms',
      'AI models',
      'Google Drive',
      'Google Docs',
      'Google Sheets'
    ],
    flow: [
      {
        title: 'Form filled in',
        detail: 'For an application or an interview'
      },
      {
        title: 'AI-assisted review',
        detail: 'Resume and job description are read'
      },
      {
        title: 'Draft ready',
        detail: 'Evaluation, questions or feedback'
      }
    ],
    problem: [
      'For every candidate, someone had to compare the resume with the job, write interview questions and then turn the interview into feedback.'
    ],
    how: [
      {
        label: 'Reviewing applications:',
        text: 'the workflow collects the application, the resume and the job requirements. An AI step compares them and writes an evaluation with strengths and gaps. It is added to the candidate’s record and to a sheet.'
      },
      {
        label: 'Preparing interviews:',
        text: 'from the resume and the job description, it writes a set of practice questions and a matching guide for the interviewer, each as a Google Doc.'
      },
      {
        label: 'Writing feedback:',
        text: 'after the interview, it uses the transcript, the resume and the job description to prepare a feedback report and share it.'
      },
      {
        text: 'If a file or folder is missing, the form says exactly what is missing instead of failing without a message.'
      }
    ],
    features: [
      'Compares applications with the job requirements',
      'Writes interview questions and an interviewer guide',
      'Turns an interview transcript into a feedback report',
      'Saves the documents in the right folder and shares them',
      'Explains what is missing when it can’t continue'
    ],
    result: 'The hiring team starts from a prepared draft at each step instead of a blank page.'
  },
  {
    slug: 'records-in-sync',
    title: 'Records in sync',
    summary: 'A new joiner’s details go from the HR system into two other systems, without typing them again.',
    area: 'HR and operations',
    tools: [
      'n8n',
      'Webhooks',
      'API integrations',
      'Scheduled runs'
    ],
    flow: [
      {
        title: 'New joiner added',
        detail: 'In the HR system'
      },
      {
        title: 'Match the details',
        detail: 'Department, job title and manager'
      },
      {
        title: 'Records created',
        detail: 'In two other systems'
      }
    ],
    problem: [
      'Each new joiner had to be added to the HR system and then again to two other systems. Each system stores things like departments and job titles in its own way.'
    ],
    how: [
      {
        text: 'Adding someone to the HR system starts the workflow. It waits a day before continuing, or over the weekend if it is Friday, so there is time to complete the person’s details.'
      },
      {
        text: 'It then finds the matching department, job title, grade and manager in the other systems, because each one uses its own IDs.'
      },
      {
        text: 'Before creating anything in the second system, it checks for an existing contact, employee or user, so people aren’t added twice.'
      }
    ],
    features: [
      'Starts when a new joiner is added',
      'Waits until the details are likely to be complete',
      'Matches departments, job titles and managers',
      'Checks for existing records to avoid duplicates'
    ],
    result: 'HR enters the details once, and the other systems get matching records.'
  },
  {
    slug: 'lost-deal-review',
    title: 'Lost deal review',
    summary: 'When a deal is lost, AI reads its history and writes a report on what happened.',
    area: 'Sales',
    tools: [
      'n8n',
      'Webhooks',
      'n8n forms',
      'CRM',
      'AI models',
      'Google Drive',
      'Google Sheets'
    ],
    flow: [
      {
        title: 'Deal is lost',
        detail: 'From the CRM or a form'
      },
      {
        title: 'AI reads the history',
        detail: 'Deal details and notes'
      },
      {
        title: 'Report saved',
        detail: 'In Google Drive and a sheet'
      }
    ],
    problem: [
      'The reasons a deal was lost are often spread over weeks of notes, so reviewing it properly takes time and is easy to skip.'
    ],
    how: [
      {
        text: 'The workflow starts from the CRM, or when someone pastes the link to a deal into a form. If the deal isn’t actually lost, it asks whether to continue.'
      },
      {
        text: 'It collects the deal details and the notes, then cleans up the text so the AI step can read it. Simple rules also flag spam and job seekers.'
      },
      {
        text: 'An AI step then writes the report: why the deal was lost and whether it could be recovered. The report is saved to Google Drive and a row is added to a sheet.'
      }
    ],
    features: [
      'Starts from the CRM or a simple form',
      'Asks first if the deal isn’t lost',
      'Flags spam and other records that aren’t real leads',
      'Writes the report and files it',
      'Records it in the sheet if the AI step fails'
    ],
    result: 'Lost deals get a written review in the same format, without anyone reading through all the notes first.'
  },
  {
    slug: 'error-alerts',
    title: 'Error alerts',
    summary: 'When a workflow fails, one shared error workflow tells the team what broke and where.',
    area: 'Maintenance',
    tools: [
      'n8n',
      'Team chat'
    ],
    flow: [
      {
        title: 'A workflow fails',
        detail: 'Any workflow connected to it'
      },
      {
        title: 'Shared error workflow',
        detail: 'It collects what went wrong'
      },
      {
        title: 'Team is told',
        detail: 'With a link to the failed run'
      }
    ],
    problem: [
      'An automation that stops working quietly is easy to miss until someone notices that the data isn’t there.'
    ],
    how: [
      {
        text: 'I built one shared error workflow and connected the others to it. When a run fails, n8n starts it automatically.'
      },
      {
        text: 'It sends a message to the team chat with the workflow name, the step that failed, the error and a link to that run.'
      },
      {
        text: 'It also checks whether the failure came from a test or a live run and uses separate settings for each, so tests don’t get mixed up with real problems.'
      }
    ],
    features: [
      'One error workflow shared by the others',
      'Names the workflow and the step that failed',
      'Links straight to the failed run',
      'Keeps test and live errors apart'
    ],
    result: 'Failed runs get noticed, and whoever fixes them can go straight to the right step.'
  }
];
