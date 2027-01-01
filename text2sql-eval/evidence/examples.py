"""Reproduce the constructed examples and check arithmetic in the December 2026 survey.

Run with Python 3. No benchmark, external evaluator or model is required.
"""

from collections import Counter
from fractions import Fraction
import sqlite3


def compare_sales(db):
    db.executescript("""
        CREATE TABLE sale(
          id INTEGER PRIMARY KEY,
          customer TEXT NOT NULL,
          status TEXT NOT NULL
        );
        INSERT INTO sale VALUES
          (1, 'Ada', 'paid'),
          (2, 'Ada', 'paid'),
          (3, 'Bo', 'paid');
    """)
    ref = "SELECT customer FROM sale WHERE status = 'paid' ORDER BY id"
    distinct = "SELECT DISTINCT customer FROM sale WHERE status = 'paid' ORDER BY customer"
    missing = "SELECT customer FROM sale ORDER BY id"

    def check(case, candidate, expected):
        actual = db.execute(candidate).fetchall()
        answer = db.execute(ref).fetchall()
        observed = (set(answer) == set(actual), Counter(answer) == Counter(actual),
                    answer == actual)
        assert observed == expected, (case, answer, actual, observed)
        print(case, answer, actual, observed)

    check("Distinct", distinct, (True, False, False))
    check("Reverse", ref + " DESC", (True, True, False))
    check("Missing predicate", missing, (True, True, True))
    db.execute("INSERT INTO sale VALUES (4, 'Cy', 'void')")
    check("Missing predicate after insertion", missing, (False, False, False))


def compare_stores(db):
    db.executescript("""
        CREATE TABLE stores(id INTEGER PRIMARY KEY);
        CREATE TABLE payments(
          id INTEGER PRIMARY KEY,
          store INTEGER NOT NULL REFERENCES stores(id),
          buyer INTEGER NOT NULL
        );
        INSERT INTO stores VALUES (1), (2);
        INSERT INTO payments VALUES (10, 1, 7), (11, 2, 8);
    """)
    counts = """
        SELECT s.id, COUNT(DISTINCT p.buyer), COUNT(p.buyer), COUNT(*)
        FROM stores AS s
        LEFT JOIN payments AS p ON p.store = s.id
        GROUP BY s.id ORDER BY s.id
    """

    def check(case, expected):
        actual = db.execute(counts).fetchall()
        assert actual == expected, (case, actual)
        print(case, actual)

    check("Initial", [(1, 1, 1, 1), (2, 1, 1, 1)])
    db.execute("INSERT INTO payments VALUES (12, 1, 7)")
    check("Repeated buyer", [(1, 1, 2, 2), (2, 1, 1, 1)])
    db.execute("DELETE FROM payments WHERE id = 11")
    check("Empty store", [(1, 1, 2, 2), (2, 0, 0, 1)])
    assert db.execute(counts.replace("LEFT JOIN", "JOIN")).fetchall() == [(1, 1, 2, 2)]


def arithmetic():
    # Arithmetic on the reported counts and rounded rates, without rerunning systems.
    assert (81 - 52) - (62 - 56) == 23  # Jin et al.
    assert round(0.831 * 0.592, 3) == 0.492  # Alrashed et al.
    assert (59 + 58) / 600 * 100 == 19.5  # FlinkEval, explicit schema
    assert round((303 - 16) / 600 * 100, 1) == 47.8  # FlinkEval, clues omitted
    # Hypothetical repeated attempts, selective risk and an audit of 1,000 decisions.
    p = Fraction(4, 5)
    assert 1 - (1 - p) ** 3 == Fraction(992, 1000)
    assert p ** 3 == Fraction(512, 1000)
    assert (80 - 72) / 80 == 0.10
    lost, recovered = 800 // 10, 200 // 4
    assert (800 - lost + recovered, lost + recovered) == (770, 130)


if __name__ == "__main__":
    connection = sqlite3.connect(":memory:")
    try:
        connection.execute("PRAGMA foreign_keys = ON")
        compare_sales(connection)
        compare_stores(connection)
        arithmetic()
    finally:
        connection.close()
