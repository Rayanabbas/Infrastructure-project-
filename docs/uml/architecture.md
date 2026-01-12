```mermaid
flowchart LR
Controller --> UseCase
UseCase --> Domain
UseCase --> Repository
Repository --> Infrastructure
