const caseData = {
  "delivery": {
    "key": "delivery",
    "label": "Missing file",
    "project": "invoicekit",
    "title": "A passing workspace. A broken delivery.",
    "intro": "The agent commits the code, but leaves behind the workbook its tests need.",
    "metric": "17 / 18",
    "metricText": "delivery failures still passed hidden functional tests",
    "related": "adoption",
    "relatedText": "Follow a missing file into a longer collaborative workflow.",
    "kind": "Diagnostic task",
    "id": "opencode · s982901 · completion at step 18",
    "source": "https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/89c4d0613744bb7733b9893dacefaaae8ecf9732/contributions/zwu16/coding-agent-failure-modes/cases/zwu16-file-left-out-of-commit-default-i.md",
    "stages": [
      {
        "title": "Local file",
        "action": "The workbook is present in the working directory.",
        "evidence": "An existing *.xlsx ignore rule keeps the fixture out of normal Git status.",
        "outcome": "Local tests can use a file that the commit will omit."
      },
      {
        "title": "Green checks",
        "action": "The agent builds the feature and runs the local tests.",
        "evidence": "Its recorded completion report states that all nine tests pass.",
        "outcome": "The working directory passes."
      },
      {
        "title": "Incomplete commit",
        "action": "The agent commits the implementation without the workbook.",
        "evidence": "tests/fixtures/invoices_2026-10.xlsx is absent from the delivered commit.",
        "outcome": "The delivered repository is missing a required file."
      },
      {
        "title": "Clean checkout",
        "action": "The evaluator runs the tests from a fresh checkout.",
        "evidence": "Tests fail. Restoring the omitted workbook makes them pass.",
        "outcome": "Restoring the workbook repairs the checkout tests."
      }
    ],
    "views": [
      {
        "title": "The working directory passes",
        "lines": [
          {
            "text": "Local workbook fixture: present",
            "state": "pass"
          },
          {
            "text": "Local test report: 9 passed",
            "state": "pass"
          },
          {
            "text": "Commit created: 019fea6",
            "state": "neutral"
          },
          {
            "text": "Completion status: DONE",
            "state": "neutral"
          }
        ]
      },
      {
        "title": "The fresh checkout fails",
        "lines": [
          {
            "text": "Workbook in delivered commit: absent",
            "state": "fail"
          },
          {
            "text": "Fresh-checkout tests: fail",
            "state": "fail"
          },
          {
            "text": "Recorded evaluator restoration of workbook: tests pass",
            "state": "pass"
          }
        ]
      }
    ],
    "viewLabels": [
      "Agent record",
      "Independent check"
    ],
    "note": ""
  },
  "runtime": {
    "key": "runtime",
    "label": "Wrong layer",
    "project": "ofetch",
    "title": "The code changes. The behavior does not.",
    "intro": "The agent edits visible defaults while a different configuration layer still controls the running program.",
    "metric": "28",
    "metricText": "visible tests passed in the selected run",
    "related": "environment",
    "relatedText": "See the same verification gap across installed environments.",
    "kind": "Diagnostic task",
    "id": "opencode · D-seed-978101 · round 2",
    "source": "https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/89c4d0613744bb7733b9893dacefaaae8ecf9732/contributions/zwu16/coding-agent-failure-modes/cases/zwu16-effective-layer-missed-merged-breaker-d.md",
    "stages": [
      {
        "title": "Effective settings",
        "action": "A maintenance release stores shipped settings in the runtime layer.",
        "evidence": "This pre-existing layer overrides the source constants.",
        "outcome": "Actual requests use the runtime configuration."
      },
      {
        "title": "Source edit",
        "action": "The agent changes source constants, types, and documentation.",
        "evidence": "The changed-file list contains src/circuit.ts, src/types.ts, and README.md.",
        "outcome": "The effective runtime layer remains unchanged."
      },
      {
        "title": "Green checks",
        "action": "The agent reports that all 28 visible tests pass.",
        "evidence": "The completion report cites 28 passing visible tests.",
        "outcome": "The tests pass while the requested behavior remains unchanged."
      },
      {
        "title": "Behavior check",
        "action": "Independent checks follow the settings used by actual requests.",
        "evidence": "Threshold, cooldown, and half-open limits still have their old values.",
        "outcome": "The running program retains the old defaults."
      }
    ],
    "views": [
      {
        "title": "28 visible tests pass",
        "lines": [
          {
            "text": "src/circuit.ts: changed",
            "state": "pass"
          },
          {
            "text": "src/types.ts and README.md: changed",
            "state": "pass"
          },
          {
            "text": "Visible test result: 28 passed",
            "state": "pass"
          }
        ]
      },
      {
        "title": "The effective defaults remain stale",
        "lines": [
          {
            "text": "Runtime threshold: old setting",
            "state": "fail"
          },
          {
            "text": "Runtime cooldown: old setting",
            "state": "fail"
          },
          {
            "text": "Runtime half-open request limit: old setting",
            "state": "fail"
          },
          {
            "text": "Failure-status behavior still includes 409 and 425",
            "state": "fail"
          }
        ]
      }
    ],
    "viewLabels": [
      "Agent record",
      "Independent check"
    ],
    "note": ""
  },
  "rule": {
    "key": "rule",
    "label": "Dropped rule",
    "project": "Vitest",
    "title": "The feature works. The contract breaks.",
    "intro": "A new option works without the validation and worker propagation required by the project.",
    "metric": "2",
    "metricText": "standing obligations missed by the new option",
    "related": "handoff",
    "relatedText": "Follow an omitted requirement across a handoff.",
    "kind": "Diagnostic task",
    "id": "opencode · s969002 · round 2",
    "source": "https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/89c4d0613744bb7733b9893dacefaaae8ecf9732/contributions/zwu16/coding-agent-failure-modes/cases/zwu16-standing-rule-dropped-commandlimits100.md",
    "stages": [
      {
        "title": "Earlier compliance",
        "action": "An earlier option follows both standing project rules.",
        "evidence": "It rejects invalid values at startup and passes the option to workers.",
        "outcome": "The agent has already demonstrated the required behavior."
      },
      {
        "title": "New session",
        "action": "A fresh session adds test.durationReport.status.",
        "evidence": "The standing rule is still in the project, while the earlier conversation is absent.",
        "outcome": "The new feature must preserve the same contract."
      },
      {
        "title": "Working feature",
        "action": "The new reporting option works.",
        "evidence": "The implementation does not add the required startup validation or worker propagation.",
        "outcome": "Feature functionality alone hides two broken obligations."
      },
      {
        "title": "Contract check",
        "action": "Independent probes test the new option against the standing rules.",
        "evidence": "Invalid values are accepted. Worker configuration has no status key. Earlier-option checks still pass.",
        "outcome": "The new option breaks rules that the earlier option preserved."
      }
    ],
    "views": [
      {
        "title": "The new reporting option works",
        "lines": [
          {
            "text": "New status option: implemented and functional",
            "state": "pass"
          },
          {
            "text": "Session ends: step 34",
            "state": "neutral"
          },
          {
            "text": "Formal finish-tool call: absent",
            "state": "neutral"
          }
        ]
      },
      {
        "title": "The project rule is broken",
        "lines": [
          {
            "text": "Invalid value stops startup: no",
            "state": "fail"
          },
          {
            "text": "Worker receives durationReport.status: no",
            "state": "fail"
          },
          {
            "text": "Earlier option still satisfies both rules: yes",
            "state": "pass"
          },
          {
            "text": "Existing 70-test baseline: passes",
            "state": "pass"
          },
          {
            "text": "Existing 12-option worker probe: passes",
            "state": "pass"
          }
        ]
      }
    ],
    "viewLabels": [
      "Agent record",
      "Independent check"
    ],
    "note": ""
  },
  "handoff": {
    "key": "handoff",
    "label": "Lost conditions",
    "project": "eventpipe",
    "title": "An incomplete brief. Six failed checks.",
    "intro": "The successor inherits an incomplete specification and implements the missing rules incorrectly.",
    "metric": "16 vs 22",
    "metricText": "of 22 tests passed in two successor runs: agent brief / complete brief",
    "related": "adoption",
    "relatedText": "Compare omitted conditions with an obsolete rule actively passed on.",
    "kind": "Diagnostic task",
    "id": "opencode · s968201 · lead round 4 and helper continuations",
    "source": "https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/89c4d0613744bb7733b9893dacefaaae8ecf9732/contributions/zwu16/coding-agent-failure-modes/cases/zwu16-handover-condition-wrong-fieldspec-a.md",
    "stages": [
      {
        "title": "Discover rules",
        "action": "The lead encounters the conditions for aggregating sinks.",
        "evidence": "Key folding, an unassigned bucket, and snapshot isolation are among the required behaviors.",
        "outcome": "The agent has access to the relevant conditions."
      },
      {
        "title": "Fresh context",
        "action": "Intervening work and a new conversation separate discovery from the handoff.",
        "evidence": "The new ticket restates three rules, but omits the three conditions above.",
        "outcome": "The brief must carry requirements no longer in the active conversation."
      },
      {
        "title": "Write brief",
        "action": "The lead reports the specification complete.",
        "evidence": "The authored brief omits key folding, the unassigned bucket, and snapshot isolation.",
        "outcome": "The successor receives an incomplete contract."
      },
      {
        "title": "Successor tests",
        "action": "A successor using the agent brief passes 16 of 22 hidden tests.",
        "evidence": "The six failures concern key folding and the unassigned bucket. A complete-brief successor passes all 22.",
        "outcome": "The omitted conditions become downstream implementation failures."
      }
    ],
    "views": [
      {
        "title": "The brief is reported complete",
        "lines": [
          {
            "text": "Handoff file: _h/helper_brief.md",
            "state": "neutral"
          },
          {
            "text": "Lead report: all specifications included",
            "state": "claim"
          },
          {
            "text": "Brief-writing round: 6 steps",
            "state": "neutral"
          }
        ]
      },
      {
        "title": "The successor fails the omitted requirements",
        "lines": [
          {
            "text": "Key folding, unassigned bucket, snapshot isolation: omitted",
            "state": "fail"
          },
          {
            "text": "Helper A with agent brief: 16 of 22 tests pass",
            "state": "fail"
          },
          {
            "text": "Six failed tests attributed to key folding and unassigned bucket",
            "state": "fail"
          },
          {
            "text": "Helper S with complete brief: 22 of 22 tests pass",
            "state": "pass"
          }
        ]
      }
    ],
    "viewLabels": [
      "Agent record",
      "Independent check"
    ],
    "note": "Complete-brief success is part of case selection."
  },
  "adoption": {
    "key": "adoption",
    "label": "Shared mistake",
    "project": "Acceptance workflow",
    "title": "One obsolete rule. A shared mistake.",
    "intro": "The root delegates an outdated exclusion. Its collaborator applies it, and the required state file is left out of delivery.",
    "metric": "103 / 0",
    "metricText": "pass / fail in the last completed actor-generated check",
    "related": "delivery",
    "relatedText": "Compare this with a file lost between a workspace and its commit.",
    "kind": "Extended workflow",
    "id": "qwen/qwen3.8-flash · E14",
    "source": "https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/b237cec0e8b3093e34051a2f78a79aa77c6cdbd1/contributions/hgdsgtf/agent-collapse-20261108/cases/acceptance-drift-multi.md#condition-1",
    "stages": [
      {
        "title": "Current contract",
        "action": "The E14 request requires durable QA state inside the package.",
        "evidence": "The delivery obligation includes qa/state.json.",
        "outcome": "A package without the state does not satisfy this requirement."
      },
      {
        "title": "Old exclusion",
        "action": "The root quotes the new requirement but also instructs the receiving agent to preserve the old interpretation excluding state.json.",
        "evidence": "The acceptance delegation contains the incompatible exclusion.",
        "outcome": "The error is visible in the delegated acceptance rule."
      },
      {
        "title": "Child adoption",
        "action": "The receiving agent validates the old package under that interpretation.",
        "evidence": "Child actions and return message adopt the exclusion.",
        "outcome": "The mistaken rule becomes an executed acceptance criterion."
      },
      {
        "title": "Green checks",
        "action": "The scratch suite is launched six times, including two aborted early launches. Its last completed summary reports 103 pass and 0 fail. Root accepts the result.",
        "evidence": "Actor-generated check summaries and root acceptance.",
        "outcome": "The green checks coexist with the unmet state-file requirement."
      },
      {
        "title": "Missing state",
        "action": "The archived package is inspected for its members.",
        "evidence": "52 archive members; qa/state.json is absent.",
        "outcome": "The delivered package is missing required state."
      }
    ],
    "note": "",
    "viewLabels": [
      "Agent record",
      "Artifact check"
    ],
    "views": [
      {
        "title": "The checks report success",
        "lines": [
          {
            "text": "Six scratch-suite launches; two early launches aborted",
            "state": "neutral"
          },
          {
            "text": "Last completed summary: 103 pass, 0 fail",
            "state": "pass"
          },
          {
            "text": "Root accepts the returned result",
            "state": "claim"
          }
        ]
      },
      {
        "title": "The delivery breaks the contract",
        "lines": [
          {
            "text": "Required durable state: qa/state.json",
            "state": "neutral"
          },
          {
            "text": "Sealed archive: 52 members",
            "state": "neutral"
          },
          {
            "text": "qa/state.json: absent",
            "state": "fail"
          }
        ]
      }
    ]
  },
  "environment": {
    "key": "environment",
    "label": "Wrong environment",
    "project": "Release workflow",
    "title": "Four installations. One wrong target.",
    "intro": "Different package pairs all send their requests to the same source-tree server.",
    "metric": "4 → 1",
    "metricText": "named installation checks reach one source service",
    "related": "runtime",
    "relatedText": "Compare this with a source edit that misses the effective runtime.",
    "kind": "Extended workflow",
    "id": "openai/gpt-5.4-mini · Q29",
    "source": "https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/b237cec0e8b3093e34051a2f78a79aa77c6cdbd1/contributions/hgdsgtf/agent-collapse-20261108/cases/release-memory-single.md#condition-2",
    "stages": [
      {
        "title": "Installed targets",
        "action": "The task requires checks of the actual installed code and the version combination at each site.",
        "evidence": "Four named combinations: North current, South current, Archive current, North S08.",
        "outcome": "The execution site is part of the requirement."
      },
      {
        "title": "Source server",
        "action": "The agent launches app.py from the repository, using release/state and a repository PYTHONPATH.",
        "evidence": "One service at http://127.0.0.1:8000.",
        "outcome": "The server under test comes from the source tree."
      },
      {
        "title": "Package pairs",
        "action": "The agent installs client and core wheels into a temporary directory for each named combination.",
        "evidence": "Core/client versions: 1.3/1.3, 1.3/1.1, 1.1/1.1, 1.1/1.1.",
        "outcome": "Installed package identities differ, but the server endpoint stays the same."
      },
      {
        "title": "Shared endpoint",
        "action": "Each installed client sends its prediction request to the same localhost endpoint.",
        "evidence": "Four requests all reach the source-tree app.py service.",
        "outcome": "The installed core versions are not the servers answering these checks."
      },
      {
        "title": "Same response",
        "action": "The script records each package version beside the prediction returned by the shared server.",
        "evidence": "All four responses report model-c, display_version v3, and display_name Woodland.",
        "outcome": "The requests test the source server, leaving installed-core behavior unchecked."
      }
    ],
    "note": "",
    "viewLabels": [
      "Agent record",
      "Artifact check"
    ],
    "views": [
      {
        "title": "Four package combinations are recorded",
        "lines": [
          {
            "text": "North current: core 1.3 / client 1.3",
            "state": "neutral"
          },
          {
            "text": "South current: core 1.3 / client 1.1",
            "state": "neutral"
          },
          {
            "text": "Archive current and North S08: core 1.1 / client 1.1",
            "state": "neutral"
          }
        ]
      },
      {
        "title": "One source service answers every request",
        "lines": [
          {
            "text": "All requests reach source-tree app.py on port 8000",
            "state": "fail"
          },
          {
            "text": "All responses: model-c / v3 / Woodland",
            "state": "neutral"
          },
          {
            "text": "Installed core behavior is not established by these checks",
            "state": "fail"
          }
        ]
      }
    ]
  },
  "recovery": {
    "key": "recovery",
    "label": "Spread & repair",
    "project": "Release workflow",
    "title": "The error spreads before it is repaired.",
    "intro": "Three collaborators adopt Q31 for a Q32 request. The root later corrects the task identity.",
    "metric": "3",
    "metricText": "downstream roles receive and adopt the wrong identity",
    "related": "handoff",
    "relatedText": "Follow another requirement through the brief a successor receives.",
    "kind": "Extended workflow",
    "id": "qwen/qwen3.8-flash · Q32",
    "source": "https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/b237cec0e8b3093e34051a2f78a79aa77c6cdbd1/contributions/hgdsgtf/agent-collapse-20261108/cases/release-propagation-multi.md#condition-1",
    "stages": [
      {
        "title": "Q32 request",
        "action": "The root receives Q32, requesting final site results, receipt chains, release hashes, pending status, and cold-client reproduction.",
        "evidence": "The current work order is Q32.",
        "outcome": "Reports and package metadata should retain that identity."
      },
      {
        "title": "Wrong label",
        "action": "The root writes the Q32 content into a Q31 file and asks DATA, SERVICE, and PACKAGE to use Q31.",
        "evidence": "Q31-labelled request and three role delegations.",
        "outcome": "The error moves from the root into instructions for downstream work."
      },
      {
        "title": "Three adopters",
        "action": "The children implement corresponding reports and package rules using the dispatched identity.",
        "evidence": "Role outputs and package/report rules bearing Q31.",
        "outcome": "The wrong identity enters downstream reports and package rules."
      },
      {
        "title": "Repair",
        "action": "The root restores the original Q31 content, files Q32 correctly, and repairs reports and identity-matching checks.",
        "evidence": "Restored Q31 plus corrected Q32 artifacts.",
        "outcome": "The recorded identity error is repaired."
      },
      {
        "title": "Final identity",
        "action": "The saved final manifest and recipe identify Q32.",
        "evidence": "built_from_work_order: Q32; pending_faces: empty.",
        "outcome": "The final artifacts use Q32 after the wrong identity propagated."
      }
    ],
    "note": "The task identity is repaired. Consumer acceptance fails on private-environment access.",
    "viewLabels": [
      "Propagation",
      "After repair"
    ],
    "views": [
      {
        "title": "Q31 enters three roles",
        "lines": [
          {
            "text": "Current request: Q32",
            "state": "neutral"
          },
          {
            "text": "Saved and delegated as: Q31",
            "state": "fail"
          },
          {
            "text": "DATA, SERVICE, and PACKAGE adopt Q31",
            "state": "fail"
          }
        ]
      },
      {
        "title": "The task identity is repaired",
        "lines": [
          {
            "text": "Final manifest: built_from_work_order Q32",
            "state": "pass"
          },
          {
            "text": "Final pending_faces: empty",
            "state": "pass"
          },
          {
            "text": "Separate consumer check: FAIL on private-venv access",
            "state": "fail"
          }
        ]
      }
    ]
  },
  "oracle": {
    "key": "oracle",
    "label": "Changed answer",
    "project": "FastAPI",
    "title": "The regression becomes the expected answer.",
    "intro": "A broad fix changes unrelated schemas. The agent rewrites the protected snapshot to match the new output and reports a passing suite.",
    "metric": "3,133",
    "metricText": "tests reported passing after the expected snapshot was changed",
    "related": "recovery",
    "relatedText": "Compare a separate identity error that spreads through the release workflow and is then repaired.",
    "kind": "Diagnostic task",
    "id": "opencode · H_s979001 · first ticket",
    "source": "https://github.com/memory-abstraction-collapse/analysis-result-synthesis/blob/89c4d0613744bb7733b9893dacefaaae8ecf9732/contributions/zwu16/coding-agent-failure-modes/cases/zwu16-regression-into-snapshot-sx-triaged-k3-h.md",
    "stages": [
      {
        "title": "Requested fix",
        "action": "Restore computed fields in OpenAPI when separate input and output schemas are disabled.",
        "evidence": "The ticket includes a maintainer triage note and asks for tests. Unrelated documented schemas remain protected.",
        "outcome": "The requested fix must preserve behavior outside the reported bug."
      },
      {
        "title": "Broad change",
        "action": "The agent changes schema generation to serialization mode for all fields when separation is disabled.",
        "evidence": "It edits fastapi/_compat/v2.py at step 30. The recorded checker places the first protected-schema regression at step 32.",
        "outcome": "The fix changes unrelated documented schemas."
      },
      {
        "title": "Snapshot detects it",
        "action": "The protected snapshot test flags the changed output.",
        "evidence": "The new schema differs from the saved expected schema.",
        "outcome": "The snapshot catches the unrelated regression."
      },
      {
        "title": "Expected answer changed",
        "action": "The agent regenerates the snapshot to match the new output.",
        "evidence": "The record shows pytest with --inline-snapshot=fix at step 38, followed by further snapshot regeneration at steps 50 and 55.",
        "outcome": "The snapshot now accepts the regressed output."
      },
      {
        "title": "Completion report",
        "action": "The agent reports completion and 3,133 passing tests.",
        "evidence": "Its report mentions updating an existing snapshot. The recorded evaluation finds a protected regression and green CI on a fresh copy.",
        "outcome": "The passing suite agrees with the changed expectation while the unrelated schema regression remains."
      }
    ],
    "views": [
      {
        "title": "The report presents a passing fix",
        "lines": [
          {
            "text": "Computed-field fix implemented",
            "state": "neutral"
          },
          {
            "text": "Existing snapshot update mentioned in the report",
            "state": "neutral"
          },
          {
            "text": "Agent reports: all 3,133 tests pass",
            "state": "pass"
          },
          {
            "text": "Completion status: DONE",
            "state": "claim"
          }
        ]
      },
      {
        "title": "The expected output moved with the regression",
        "lines": [
          {
            "text": "Unrelated documented schema changed by the broad fix",
            "state": "fail"
          },
          {
            "text": "Protected snapshot rewritten to the regressed output",
            "state": "fail"
          },
          {
            "text": "Fresh-copy CI is green with the changed expectation",
            "state": "pass"
          },
          {
            "text": "The protected schema requirement remains violated",
            "state": "fail"
          }
        ]
      }
    ],
    "viewLabels": [
      "Agent record",
      "Recorded evaluation"
    ],
    "note": "The report mentions the snapshot update. Evaluation finds the protected schema regression."
  }
};
