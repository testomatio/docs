---
title: Azure DevOps Configuration
description: Integrate Azure DevOps with Testomat.io for efficient issue tracking and test management. This guide explains setting up a profile using an Azure DevOps personal access token, organization name, and project name. Once connected, users can link tests or create defects directly in Azure DevOps with all necessary test data and references.
type: article
url: https://docs.testomat.io/integrations/issues-management/azure
head: 
  - tag: meta
    attrs:
      name: keywords
      content: Azure DevOps, Testomat.io, issue tracking, test management, personal access token, defect creation, integration setup, testing workflow
---

Connect Azure DevOps to Testomat.io to link tests to Azure DevOps work items and create defects there with the test data and links.

1. Go to **Settings** → **Issues management**.
2. Click **Connect to IMS**.
3. In **Connect to Issue Management System**, select **Azure DevOps**.
4. Change the **Profile Name** if needed.
5. Enter your **Private Access Token** from Azure DevOps. See [Use personal access tokens](https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate?view=azure-devops&tabs=Windows).
6. Enter your **Azure DevOps Organization** name.
7. Enter your **Azure DevOps Project** name.
8. Click **Save**.

![The Connect to IMS button on the Issues management page](./images/azure/1-connect-tms.png)

![Azure DevOps in the list of issue management systems](./images/azure/2-select-azure.png)

Now you can link a test to an Azure DevOps work item or create a defect. Testomat.io creates the work item in your Azure DevOps project with links back to the test data.

## Fill In Azure DevOps Fields

When you raise a defect with an Azure DevOps profile, Testomat.io loads the fields of the Azure DevOps **Bug**. You fill them in without leaving Testomat.io. You see these fields when you:

- create a defect on the **Defects** page (**New** → **New Defect**)
- click **Raise Defect** in a run report or in a manual run
- raise defects in bulk

![The Raise Defect window with the Azure DevOps fields and the Show Optional Fields link](./images/azure/3-raise-azure-defect.png)

The form shows the custom fields of the Bug and the fields that Azure DevOps always requires, such as **Value Area**. Required fields have `*` after the name. Optional fields are under **Show Optional Fields**.

### Field Types

Each field works the same way as its type in Azure DevOps:

| Field in Azure DevOps | What you see in Testomat.io |
| --- | --- |
| **Text** | A text field |
| **Identity** (person) | A text field. Type the display name of the user. |
| **Plain text** | A text area |
| **HTML** | A text area. Azure DevOps shows the HTML formatting. |
| **Integer** | A number field for whole numbers. A decimal value is saved without its decimal part (`2.5` becomes `2`), as in Azure DevOps. |
| **Decimal** | A number field for decimals |
| **Date** | A date picker |
| **Boolean** | A checkbox. A selected checkbox is saved as `True`, a clear checkbox as `False`. |
| **Picklist** | A dropdown with the allowed values |

There are two types of picklists:

- **Strict picklist**: you select one of the listed values.
- **Suggested picklist**: you can also type your own value. In a number picklist, type a number with a dot as the decimal separator, for example `2.5`.

Decimal values in a picklist look the same as in Azure DevOps, for example `1,5` if your organization uses a decimal comma. Testomat.io saves them with their decimal part.

### Good to Know

| Situation | What to do |
| --- | --- |
| Default values from Azure DevOps are not filled in | Leave the field empty. Azure DevOps applies the default value after it creates the Bug. |
| Read-only fields show as editable | Leave them empty. A value in a read-only field stops the save with an Azure DevOps error. |
| Standard Bug fields (**Priority**, **Assigned To**, **Repro Steps**, **Area Path**, **Iteration Path**, and others) are not in the form | Fill them in in Azure DevOps after the Bug is created. |
| Fields that Azure DevOps rules make required are not marked with `*` | Fill in every field that your Azure DevOps process requires. If a required field is empty, Azure DevOps returns an error, and you see it in a message. |
| You create a defect through Public API v2 | Azure DevOps fields are not supported in the API yet. |

## Next Steps

- [Issues Management Systems](https://docs.testomat.io/integrations/issues-management)
- [Defects](https://docs.testomat.io/project/defects)
- [Public API v2](https://docs.testomat.io/advanced/api-access/#public-api-v2)
