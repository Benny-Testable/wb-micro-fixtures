# java-maven-micro

Small Java 17 / Maven fixture for Testable whitebox retests. A scan of it should take minutes, not hours.

## Used by
- TDL-336 (Maven tools under umask 077): checkstyle, spotbugs, pitest, owasp-depcheck, maven-versions, jacoco, coverage_delta, def_use.
- TDL-338 (late folders): cpd, pmd, java-perf-dependency, grype.
- TDL-164 (regression check: coverage_delta completed with Java rows).
- TDL-240 (Java: Change Impact Analysis measured on the first scan of the branch).

## What is in it
- `pom.xml`: single module, no parent POM. Java 17 (`maven.compiler.release`), commons-lang3 3.12.0 (one real dependency so
  the dependency tools have something to read), JUnit Jupiter 5.10.2 (test), compiler plugin 3.13.0, surefire 3.2.5.
- `src/main/java/com/example/micro/`: `Calculator` (add, subtract, multiply, divide, percent), `TextUtils`
  (capitalizeWords, isPalindrome, uses commons-lang3), `Inventory` (add, remove, count, total).
- `src/test/java/com/example/micro/`: `CalculatorTest` (4 tests), `TextUtilsTest` (2), `InventoryTest` (3). 9 tests.

## Git history (the push script must recreate it: 2 commits on the branch)
1. Commit 1 "Commit 1: base fixture": every file, but `Calculator.java` WITHOUT the `percent` method (and its javadoc line and
   the blank line before it), and `CalculatorTest.java` WITHOUT the `percentOfWhole` test (and the blank line before it).
2. Commit 2 "Commit 2: Calculator.percent() with a test": adds back exactly those two blocks (8 + 6 lines).

Why: on the first scan of a branch, Java coverage_delta diffs against the parent commit (`HEAD^`). With one commit there is
no parent and the change rows are not measured. Commit 2 changes 3 statements, all covered by the new test.

## Run locally
    mvn -B test                       # 9 tests, 0 failures; about 12-20 s with Maven start-up
    mvn -B org.jacoco:jacoco-maven-plugin:0.8.12:prepare-agent test org.jacoco:jacoco-maven-plugin:0.8.12:report
                                      # writes target/site/jacoco/jacoco.xml (LINE 41 covered / 1 missed)

## Not included on purpose
No Gradle, no multi-module build, no Apache parent POM, no planted clones, no secrets, no IaC files, no CI files.
