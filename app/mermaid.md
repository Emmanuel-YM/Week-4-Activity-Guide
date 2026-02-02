```mermaid
flowchart LR
  %% Actors
  A[Student]:::actor
  B[Teacher]:::actor
  L[Librarian]:::actor
  P[Payment Processor]:::ext
  N[Notification Service]:::ext

  %% System boundary
  subgraph Library System
    UC1((Authenticate))
    UC2((Search Catalog))
    UC3((Check Availability))
    UC4((Borrow Book))
    UC5((Return Book))
    UC6((Renew Loan))
    UC7((Reserve Book))
    UC8((Pay Fine))
    UC9((Register Member))
    UC10((Catalog New Book))
    UC11((Manage Copies))
    UC12((Generate Reports))
    UC13((Send Notices))
  end

  %% Associations
  A --- UC1
  A --- UC2
  A --- UC3
  A --- UC4
  A --- UC5
  A --- UC6
  A --- UC7
  A --- UC8

  B --- UC1
  B --- UC2
  B --- UC3
  B --- UC4
  B --- UC5
  B --- UC6
  B --- UC7
  B --- UC8

  L --- UC1
  L --- UC9
  L --- UC10
  L --- UC11
  L --- UC12
  L --- UC4
  L --- UC5
  L --- UC6
  L --- UC8

  UC8 --- P
  UC13 --- N

  classDef actor fill:#fff,stroke:#333,stroke-width:1px;
  classDef ext fill:#eef,stroke:#336,stroke-width:1px,stroke-dasharray: 4 2;
```