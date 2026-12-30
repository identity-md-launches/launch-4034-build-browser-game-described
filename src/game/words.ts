// What Bob says. All of it is written for this game, in his spirit: kind,
// unhurried, and never a correction.
import type { Kind } from './things';

export const HELLO = [
  'Come on in, the door is always open. There is a canvas on the easel with your name on it.',
  'Good morning. I have been hoping you would stop by. Pick a brush and let us see what is out there today.',
];
export const HELLO_AGAIN = [
  'Welcome back, friend. Your paintings look right at home on that wall.',
  'There you are. The valley has been resting, and it is all yours again today.',
];

export const FIRST: Record<Kind, string> = {
  fir: 'There. A happy little fir tree, and now it really lives out there. Look up through the window.',
  leaf: 'Tap in some leaves, let them fall where they like. A tree does not worry about being straight.',
  cloud: 'Clouds are the freest thing there is. Give it a soft push and let it float.',
  mountain: 'A mountain, just like that. You moved the whole earth and hardly spilled a drop.',
  cabin: 'A little cabin. Somebody is going to be very glad to live there.',
  flower: 'Wildflowers. Nobody planted those in rows, and that is the best part.',
};

export const MORE: Record<Kind, string[]> = {
  fir: ['Every tree likes a friend. Maybe that one does too.', 'Let the brush do the work. You just go along for the walk.', 'If that one leans a little, it is only listening to the wind.'],
  leaf: ['Light on this side, shade on that side. That is all a tree is.', 'That one has a good place for a nap under it.'],
  cloud: ['Any shape is a cloud shape. You cannot get it wrong.', 'Leave a bit of sky showing. It likes to be seen.'],
  mountain: ['Look how the snow finds its own way down.', 'Big things can be gentle too.'],
  cabin: ['I always wonder what is cooking in there.', 'A light in the window makes the whole valley warmer.'],
  flower: ['A dab here, a dab there. Bees will find them.', 'Small things carry a lot of the color in this world.'],
};

export const IDLE = [
  'There are no mistakes here. Only trees that have not told us where they want to stand.',
  'Take all the time you like. The mountain is not going anywhere.',
  'I like to just stand and look for a while. That counts as painting too.',
  'You can walk right out that door and visit what you painted.',
  'Flowers you paint can be picked, and petals make a paint that glows at dusk.',
  'If you ever feel stuck, make one small dab. The next one will know what to do.',
  'Hear that fire? That is the sound of nothing being wrong.',
  'Some days want a lot of trees. Some days want one.',
  'A quiet day is a good day. You are doing just fine.',
  'Try a color you would not pick. The valley does not mind.',
];

export const MIXED = ['Oh, that is a pretty one. Nobody ever mixed exactly that before.', 'Two old colors, one new one. That is a good trade.', 'Do not stir it too much. Let a little of each show.'];
export const WASHED = ['Wash it, and give it a good shake. That is the most fun part of the job.', 'Nice clean brush. A fresh start in about two seconds.', 'There it goes. All ready for the next idea.'];
export const FED = ['Our little friend on the sill thanks you kindly.', 'Look at those cheeks. That is a happy squirrel.', 'You made somebody smile, and they weigh about as much as an apple.'];
export const NUT = ['An acorn from a tree you painted. How about that.', 'Put it in your pocket. I know somebody who would love it.'];
export const OUTSIDE = 'You are standing in your own painting. Not many people get to do that.';
export const CHAT = ['Hello there. It is good to have company while I paint.', 'I am putting in a few trees of my own. We can compare notes at sunset.', 'You have a nice light hand. I noticed that.', 'Paint what makes you glad. That is the whole secret.'];
export const FIRE = 'Good and warm now. Thank you.';
export const AFTERNOON = 'The light is going gold. This is my favorite part to paint in.';
export const DUSK = 'The sun is nearly down. One last dab, if there is one you have been saving.';
export const LAMP = 'There. A little light makes any room friendlier.';

// Things to do outside, and what comes of them.
export const PLANTED = ['In the ground it goes. It will come up in whatever color is on your brush.', 'You planted that one. Give it an hour or two and it will be taller than me.', 'A tree is just an acorn that kept at it.'];
export const GROWN = 'Look at that. The acorn you planted is a whole tree now.';
export const PICKED = 'Smell those. Bring the petals in to the mortar by the door, and we will make paint of them.';
export const GROUND = ['Petal paint. It goes in the jar by your palette, and it holds on to the light when evening comes.', 'A new batch. That color grew out there this morning.'];
export const SHONE = 'That one is going to glow at dusk. You wait and see.';
export const KNOCKED = ['Somebody is home. They left two acorns on the step for you.', 'What nice neighbors. That is what happens when you paint a door on things.'];
export const LANTERN = 'That is a good light to walk home by.';
export const LANTERNS = 'All four lit. Nobody will miss the path tonight.';
export const NO_PETALS = 'Nothing to grind yet. Paint some wildflowers, walk out and pick them, and bring the petals here.';
export const NO_PAINT = 'This jar is for petal paint. It starts with wildflowers and ends in the mortar by the door.';

export const MIST = 'See that mist on the lake? It will lift when it is good and ready.';
export const MIDDAY = 'I see a few gray clouds coming. That is only the valley asking for a drink.';
export const RAIN = 'There is the rain. Everything you planted is going to love this.';
export const SNOW = 'A little snow coming down. Look how quiet it makes everything.';
export const BOW = 'Well, look out there. A rainbow. We could not have painted it better.';
export const GEESE = 'There go the geese, heading home.';
export const LANTERN_TIME = 'It is getting on toward evening. The lanterns along the path would like a light.';
export const HANG = 'That is a finished painting, friend. Let us hang it where everybody can see.';
export const HANG_EMPTY = 'A quiet canvas for a quiet day. I think that is worth hanging up too.';
