# tempwatch

Reads temperatures from a file and warns when a workshop gets too hot. It is a small practice project for the [Interlock](https://m0602232.github.io/interlock/) missions.

You need Python 3.11 or newer, and nothing else.

```bash
python tempwatch.py sample.csv
```

```bash
python -m unittest
```

Change the limit in `settings.toml`.

## Known problem

When the sensor is unplugged, the reading is empty and tempwatch still prints `OK`. It should print `NO READING`. Fixing this is the first mission, so please leave it in if you are only tidying up.
