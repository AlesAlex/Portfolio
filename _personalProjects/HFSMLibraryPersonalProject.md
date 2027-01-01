---
title : "Hierarchical Finite State Machine Library"
githubLink : https://github.com/AlexBlackfrost/Hierarchical-Finite-State-Machine
---

A hierarchical finite state machine library implemented in C#. The GitHub repository is setup as a Unity package, but the source code does not depend on Unity
packages and can be used in any C# application. This library is open source and you can check the source code on my <a title="GitHub" rel="me" data-animate-hover="pulse" href="https://github.com/AlexBlackfrost/Hierarchical-Finite-State-Machine" target="_blank">GitHub repository</a>.
Its features are:
* **Class based architecture**. State machines and states are implemented inheriting from StateMachine and State classes.
* **Nested states**. Both state machines and states can implement the different logic actions: `OnEnter()`, `OnExit()` and `OnUpdate()`.
* **Event and polling transitions**. Transitions between states can be defined using events or conditions that are checked every cycle.
* **Transition actions**. Transitions can execute an `Action` when they are executed.
* **Throughly unit-tested**. Big emphasis on unit testing and code coverage.

I also created a simple battle royale sample project to test the library. In this project there are 3 species of creatures represent by different colors. 
They fight each other until only one species remain. All the species follow the behavior defined by the state diagram below.

![Image](/images/personalProjects/HFSMLibrary/HFSMSampleStateDiagram.png)

The rules that define the food chain of these species are defined by a rock, paper, scissor system:
* 🔴 > 🟢
* 🟢 > 🔵
* 🔵 > 🔴


<iframe class="video work-box-shadow" src="https://www.youtube.com/embed/cWRrvSAdFog?si=79-OFig-Rmy9QBUt" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>  
  
I also used this library in a larger scope project, a <a href="/personalprojects/timerewindpersonalproject" target="_blank">Prince of Persia's time rewind recreation</a>.