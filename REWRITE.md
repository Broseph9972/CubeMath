# How many ways can you scramble a Rubik's Cube?

A 3 × 3 × 3 Rubik's Cube has exactly **43,252,003,274,489,856,000** possible arrangements. That is about 43 quintillion. But how do we get that number?

We will start by counting the pieces that move, and then remove the arrangements that the rules of the cube will not allow.

## First, count the pieces that move

- **8 corners:** Each corner has 3 stickers.
- **12 edges:** Each edge has 2 stickers.
- **6 centers:** Each center has 1 sticker. They stay in place relative to each other, so they tell us which colors belong on each face.

We are counting arrangements of the corners and edges. We do not need to count turning the entire cube, because that does not change how the pieces are scrambled.

## What does the ! mean?

You might recognize the exclamation mark from a math problem even if you have never used it here before. In `8!`, it means **factorial**.

A factorial means multiplying a number by every positive whole number below it. It counts arrangements of separate pieces:

`8! = 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40,320`

For a smaller example:

`3! = 3 × 2 × 1 = 6`

So 3 pieces have 6 possible arrangements.

## Count the corners

The 8 corner pieces can be placed in 8! ways:

`8! = 40,320`

Each corner can also be twisted in 3 directions. You might expect that to give us `3^8` possibilities, but there is a rule. The total twist of all 8 corners must add up to a multiple of 3.

Because of that rule, once we choose the twists of 7 corners, the twist of the 8th is already determined.

`3^7 = 2,187` valid corner orientations

Now combine the corner positions and orientations:

**Corner arrangements:** `8! × 3^7 = 88,179,840`

This rule explains why you cannot finish a cube if you twist just one corner. Its twist would not fit the restrictions of a legal scramble.

## Count the edges

The 12 edge pieces can be placed in 12! ways:

`12! = 479,001,600`

Each edge can also be flipped in 2 ways. Again, the choices are linked. An even number of edges must be flipped. Once we choose the orientations of 11 edges, the 12th edge is determined.

`2^11 = 2,048` valid edge orientations

Now combine the edge positions and orientations:

**Edge arrangements:** `12! × 2^11 = 980,995,276,800`

## One more rule: parity

Parity tells us whether pieces have been rearranged through an even or odd number of swaps.

For example, suppose we have the pieces A, B, and C.

- Swapping A and B is 1 swap, so it has odd parity.
- Swapping A and B and then swapping them back is 2 swaps, so it has even parity.

Corners and edges must have matching parity. A legal turn can never swap only two corners while leaving every edge exactly as it was. The corner and edge positions have to change in compatible ways.

That means only half of the possible corner and edge combinations are reachable. So we divide the combined count by 2.

## Put everything together

Combine the corner arrangements, edge arrangements, and parity rule:

**`(8! × 3^7 × 12! × 2^11) ÷ 2 = 43,252,003,274,489,856,000`**

The numbers `3^7` and `2^11` already take care of the orientation rules. The final division by 2 takes care of matching permutation parity.

## Build the number step by step

Use the controls to add the corner and edge arrangements, then apply the parity rule.

### Counting steps

**Step 1 of 3**

#### Count the corners

Arrange the 8 corners and choose their valid orientations.

Formula: `8! × 3^7`

Corner arrangements: **88,179,840**

Controls:

- Previous
- Corners
- Add edges
- Apply parity
- Next: Add edges

## How long would it take to try them all?

Choose how many configurations you could check each second. This estimate assumes that you never repeat a configuration and that you work continuously.

Configurations checked per second:

**Calculate**

At 1 configuration per second, checking every configuration would take about 1.37 trillion years.

## The big idea

Factorials count the ways to arrange separate pieces. The orientation rules multiply the count, but the cube's movement rules remove arrangements that legal turns cannot produce.

The result is enormous, but it only includes configurations that can be reached by turning a normally assembled cube.

## Part 2: How does a computer solve a scramble?

Instead of checking every possible cube, Kociemba's two-phase method searches for a route through a useful halfway state. The cube is not solved at that point, but it has fewer kinds of disorder left.

### Solver stages

**Step 1 of 3**

#### Start with a scrambled cube

The pieces are in mixed positions and orientations. The solver has not reached either checkpoint yet.

Drag the cube to rotate it. Press Play in the player controls to watch the computer's two phases.

Cube properties:

- Corner orientation: **Mixed**
- Edge orientation: **Mixed**
- Middle-slice edges: **Scattered**
- Piece positions: **Scrambled**

Controls:

- Previous
- Scramble
- Phase 1
- Solved
- Next: Phase 1

This is a conceptual view of what each phase does. It is not a live cube solver.

### Phase 1: Get the pieces oriented

The computer searches for moves that orient every corner and edge. It also puts the four middle-slice edges into the middle slice.

At this point, pieces can still be in the wrong positions.

### Phase 2: Finish the solve

Once the cube reaches the halfway state, the computer limits itself to moves that keep that state:

- Turn the top and bottom faces.
- Make half-turns of the front, back, left, and right faces.

It then searches these moves to put every piece in its solved position.

### How can the computer search so quickly?

Before solving the cube, the program builds lookup tables for smaller parts of the puzzle. The tables estimate how many moves those pieces still need.

During the search, the computer skips paths that cannot finish within its current move limit. It does not have to try every possible sequence.

**Fast does not always mean optimal.** A usual two-phase solver quickly finds a short solution, but it does not necessarily prove that no shorter solution exists. Finding a short route and proving that it is the shortest route are two different tasks.

The famous maximum of 20 moves is a separate mathematical result.

Read more: [Kociemba's two-phase algorithm](https://www.speedsolving.com/wiki/index.php/Kociemba%27s_Algorithm).

## Further reading

- [Why Rubik's Cube Has 43 Quintillion Combinations Possible](https://trivcentral.com/rubiks-cube-quintillion-combinations/) at Triv Central.
- [cubing.js](https://github.com/cubing/cubing.js)
- [cubing.js license](https://github.com/cubing/cubing.js/blob/main/LICENSE-MPL.md)
