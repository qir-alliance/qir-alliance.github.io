---
title: "QIR Specification: A Look Back and What's Next"
date: 2026-12-17
summary: A look back at the QIR specification milestones, recent releases, and work underway.
tags:
  - workstreams
  - recap
---

The [Quantum Intermediate Representation (QIR)](https://github.com/qir-alliance/qir-spec) has continued to evolve since the QIR Alliance first defined the Base Profile. In this post, we look back at the major specification milestones, the releases that followed, and some of the work currently underway.

## From profiles to QIR 1.0

The [Base Profile](https://github.com/qir-alliance/qir-spec/blob/1.0/specification/profiles/Base_Profile.md), added to the specification in 2022, defined a common starting point for representing quantum programs in LLVM IR. It provides a way for quantum programming tools and hardware backends to communicate using a shared representation.

The [Adaptive Profile](https://github.com/qir-alliance/qir-spec/blob/1.0/specification/profiles/Adaptive_Profile.md) followed in 2024. It builds on that foundation to support programs that use measurement results during execution. The profile also defines optional capabilities for more advanced programs, including classical computation and loops. Backends can choose which of these optional capabilities to support.

In August 2025, the Alliance formalized two [output schemas](https://github.com/qir-alliance/qir-spec/tree/1.0/specification/output_schemas), Ordered and Labeled, to define how backends report program results.

In October 2025, the Alliance published [QIR 1.0](https://github.com/qir-alliance/qir-spec/releases/tag/1.0), bringing together the Base and Adaptive Profiles and two output schemas in a stable specification for LLVM versions up to 16.

## QIR 2.0 and 2.1

[QIR 2.0](https://github.com/qir-alliance/qir-spec/releases/tag/2.0) was also released in October 2025. It switched to LLVM's opaque pointers. LLVM 16 uses them by default, and LLVM 17 removed support for typed pointers. See [LLVM's version history](https://llvm.org/docs/OpaquePointers.html#version-support) for details.

In March 2026, [QIR 2.1](https://github.com/qir-alliance/qir-spec/releases/tag/2.1) added optional Adaptive Profile [capabilities](https://github.com/qir-alliance/qir-spec/blob/2.1/specification/profiles/Adaptive_Profile.md#bullet-10-dynamic-allocation) for [dynamic allocation of qubits and results, and for arrays of those resources](https://github.com/qir-alliance/qir-spec/blob/2.1/specification/Memory_Management.md). These additions give programs more ways to manage resources during execution.

For an example of QIR adoption, see the earlier post on [Adaptive Profile support in Quantinuum Helios and System Model H2](https://www.qir-alliance.org/posts/Adaptive_Profile_Helios_H2/).

## Changes since QIR 2.1

Work has continued on the specification's main branch since the 2.1 release:

- The Adaptive Profile's [floating-point computation support was expanded](https://github.com/qir-alliance/qir-spec/pull/62) to include additional conversion and remainder instructions.
- A [writable results extension](https://github.com/qir-alliance/qir-spec/pull/68) was added as an optional capability. It allows a program to write a classical Boolean value to a result, for example when a measurement is conditionally skipped or a result needs to be corrected.

## Work in progress

There are also new proposals open for community discussion:

- The [Pulse Profile draft](https://github.com/qir-alliance/qir-spec/pull/67) explores how to represent pulse-level control in QIR, including ports, frames, and waveforms. The draft is still being developed and has open design questions.
- The [Modules and Externs proposal](https://github.com/qir-alliance/qir-spec/issues/69) explores how QIR programs can reference reusable QIR library modules and functions provided by a platform or runtime. Quantum error correction is one motivating use case.

We welcome use cases, questions, and feedback on these proposals. You can follow the discussions and contribute through the [qir-spec repository](https://github.com/qir-alliance/qir-spec).

You can also subscribe to the [QIR News RSS feed](https://www.qir-alliance.org/feed.xml) to follow future updates from the community.
