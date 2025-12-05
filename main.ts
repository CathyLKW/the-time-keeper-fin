namespace SpriteKind {
    export const Coin = SpriteKind.create()
    export const Boss_1 = SpriteKind.create()
    export const Spear = SpriteKind.create()
    export const Daji = SpriteKind.create()
    export const Grass_1 = SpriteKind.create()
    export const Gate_1 = SpriteKind.create()
    export const Grass_2 = SpriteKind.create()
    export const Boss_2 = SpriteKind.create()
    export const Grass_3 = SpriteKind.create()
    export const Boss_3 = SpriteKind.create()
    export const Death = SpriteKind.create()
    export const Spear_super = SpriteKind.create()
}
namespace StatusBarKind {
    export const Daji_health = StatusBarKind.create()
    export const Douji_Health = StatusBarKind.create()
    export const Shiva_Health = StatusBarKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    DoubleJump += 1
    music.play(music.melodyPlayable(music.jumpUp), music.PlaybackMode.UntilDone)
    if (DoubleJump < 3) {
        Josh.vy = -200
    }
    animation.runImageAnimation(
    Josh,
    assets.animation`jump`,
    500,
    true
    )
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Death, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    tiles.placeOnRandomTile(Josh, assets.tile`tile2`)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Coin, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.smiles, 200)
    music.play(music.stringPlayable("- G C5 C5 G C5 - - ", 1100), music.PlaybackMode.UntilDone)
    info.changeScoreBy(1)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (level < 4) {
        if (Josh.vx < 0) {
            projectile = sprites.createProjectileFromSprite(assets.image`Josh left`, Josh, -80, 0)
        } else {
            projectile = sprites.createProjectileFromSprite(assets.image`Josh right`, Josh, 80, 0)
        }
    }
})
function level_3_end_dialogue () {
    level = 0
    sprites.destroyAllSpritesOfKind(SpriteKind.Spear_super)
    story.printCharacterText("Damn it, how dare you slaughtering legendary figures", "Shiva")
    story.printCharacterText("No more excuses, it is you who borrowed their abilities, sayonara!", "Josh")
}
statusbars.onZero(StatusBarKind.Daji_health, function (status) {
    music.stopAllSounds()
    music.play(music.createSong(assets.song`background`), music.PlaybackMode.LoopingInBackground)
    sprites.destroy(Boss_Daji)
    sprites.destroy(Josh)
    level_1_end_dialogue()
    pause(1000)
    tiles.setCurrentTilemap(tilemap`level3`)
    scene.setBackgroundImage(assets.image`lv 1 end lv background`)
    game.setDialogFrame(assets.image`dialogue frame 1`)
    game.showLongText("The 2nd Soul: Shuten Doji, The Oni King ", DialogLayout.Top)
    pause(1000)
    Level_2()
    Josh2()
})
function level_2_end_dialogue () {
    level = 0
    sprites.destroyAllSpritesOfKind(SpriteKind.Spear)
    story.printCharacterText("Rahhhhh!!! You will not defeat my 3rd Soul", "Douji")
    story.printCharacterText("Let's see who is right, Oni King", "Josh")
}
controller.anyButton.onEvent(ControllerButtonEvent.Pressed, function () {
    if (GameON == true) {
    	
    }
})
function Status_Bar_2 () {
    Douji_HP = statusbars.create(20, 4, StatusBarKind.Douji_Health)
    Josh_HP = statusbars.create(20, 4, StatusBarKind.Health)
    Josh_HP.attachToSprite(Josh)
    Josh_HP.setLabel("Josh HP")
    Josh_HP.setColor(2, 4, 5)
    Douji_HP.attachToSprite(Boss_Douji)
    Douji_HP.setLabel("Douji HP")
    Douji_HP.setColor(14, 13, 4)
    Douji_HP.setStatusBarFlag(StatusBarFlag.SmoothTransition, true)
    Douji_HP.setBarBorder(1, 13)
}
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Spear, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.spray, 200)
})
function Start () {
    game.setDialogFrame(img`
        999999999999999999999999999999999999999999999999
        999999999999999999999999999999999999999999999999
        999911119999119991111999111199999999119999999999
        999111111191111911111191111119911191111991111999
        999111111111111111111111111111111111111911111199
        999111111111111111111111111111111111111111111199
        999111111111111111111111111111111111111111111199
        999911111111111111111111111111111111111111111199
        999991111111111111111111111111111111111111111999
        999111111111111111111111111111111111111111111999
        991111111111111111111111111111111111111111119999
        991111111111111111111111111111111111111111111999
        999111111111111111111111111111111111111111111199
        999911111111111111111111111111111111111111111199
        999111111111111111111111111111111111111111111999
        999111111111111111111111111111111111111111119999
        999111111111111111111111111111111111111111111999
        999911111111111111111111111111111111111111111199
        999911111111111111111111111111111111111111111199
        999111111111111111111111111111111111111111111199
        991111111111111111111111111111111111111111111199
        991111111111111111111111111111111111111111111999
        991111111111111111111111111111111111111111119999
        991111111111111111111111111111111111111111111999
        999111111111111111111111111111111111111111111199
        999911111111111111111111111111111111111111111199
        999111111111111111111111111111111111111111111199
        991111111111111111111111111111111111111111111199
        991111111111111111111111111111111111111111111999
        991111111111111111111111111111111111111111119999
        991111111111111111111111111111111111111111119999
        999111111111111111111111111111111111111111111999
        99d1111111111111111111111111111111111dd111111199
        9ddd111111111111111111111111111111111dd111111199
        9ddd1111111111dd111111111111111111111dd1111dd199
        9d1d111111111ddddd11111111111ddddd111ddd111ddd99
        9ddd111ddd111d111d1111ddddd11d111d11dddd111ddd99
        9d1d11ddddd11ddddd1111ddddd11ddddd11d1dd111ddd99
        9ddd11d1d1d11d111d1dd1d1ddd11d111d11dddddddddd99
        9d1d11ddddd11ddddd1dd1ddd1d11ddddddddd1ddd111ddd
        dddd11d1d1d11d111d1dd1ddddd11d111ddddddddddddddd
        dd1d1ddddddddddddd1dd1d1ddddddddddddd1dddd111ddd
        dddd1dd1d1dddd111dddddddd1dddd111ddddddddddddddd
        dd1d1ddddddddddddddddddddddddddddddddd1ddd111ddd
        ddddddddddddddddddddddd1dddddddddddddddddddddddd
        ddddddddddddddddddddddddd1ddddddddddd1dddd111ddd
        .dddddddddddddddddddddddddddddddddddddddddddddd.
        ..dddddddddddddddddddddddddddddddddddddddddddd..
        `)
    game.showLongText("Throughout human history, there is always a secret organization that maintains the operation of timeline: the TKO. Recently, they faced the greatest danger: \"The Wizard\" who tried to destory the entire timeline. According to the legend, the only way to stop him is to defeat his 3 hosted bodies of Asian Legends...", DialogLayout.Full)
    scene.setBackgroundImage(assets.image`opening background`)
    music.play(music.createSong(assets.song`background`), music.PlaybackMode.UntilDone)
    pause(500)
}
controller.anyButton.onEvent(ControllerButtonEvent.Released, function () {
    if (GameON == true) {
        animation.stopAnimation(animation.AnimationTypes.All, Josh)
    }
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    music.play(music.melodyPlayable(music.footstep), music.PlaybackMode.UntilDone)
    animation.runImageAnimation(
    Josh,
    assets.animation`left`,
    500,
    true
    )
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Boss_3, function (sprite, otherSprite) {
    sprites.destroy(sprite, effects.spray, 500)
    Shiva_HP.value += -3
})
function level_1_end_dialogue () {
    level = 0
    sprites.destroyAllSpritesOfKind(SpriteKind.Spear)
    story.printCharacterText("You are the first person who transcends my temptations...", "Daji")
    story.printCharacterText("Ok I am honoured. Now who is next?", "Josh")
}
function Status_Bar_1 () {
    Daji_HP = statusbars.create(20, 4, StatusBarKind.Daji_health)
    Josh_HP = statusbars.create(20, 4, StatusBarKind.Health)
    Josh_HP.attachToSprite(Josh)
    Josh_HP.setLabel("Josh HP")
    Josh_HP.setColor(2, 4, 5)
    Josh_HP.setStatusBarFlag(StatusBarFlag.SmoothTransition, true)
    Daji_HP.attachToSprite(Boss_Daji)
    Daji_HP.setLabel("Daji HP")
    Daji_HP.setColor(10, 3, 4)
    Daji_HP.setStatusBarFlag(StatusBarFlag.SmoothTransition, true)
    Daji_HP.setBarBorder(1, 13)
}
function Status_bar_3 () {
    Shiva_HP = statusbars.create(25, 4, StatusBarKind.Shiva_Health)
    Josh_HP = statusbars.create(20, 4, StatusBarKind.Health)
    Josh_HP.attachToSprite(Josh)
    Josh_HP.setLabel("Josh HP")
    Josh_HP.setColor(2, 4, 5)
    Shiva_HP.attachToSprite(Shiva_image)
    Shiva_HP.setLabel("Shiva HP")
    Shiva_HP.setColor(8, 9, 4)
    Shiva_HP.setStatusBarFlag(StatusBarFlag.SmoothTransition, true)
    Shiva_HP.setBarBorder(1, 13)
}
function Open_Dialogue () {
    story.printCharacterText("Hey I am Josh from the TKO, and I am here to capture you!", "Josh")
    story.printCharacterText("Are you ready to sacrifice your life for nothing?", "Wizard")
    story.showPlayerChoices("Nah, I will win", "OMG I need reinforcement", "I will sacrifice for nothing")
    if (story.checkLastAnswer("Nah, I will win")) {
        GameON = true
    } else if (story.checkLastAnswer("OMG I need reinforcement")) {
        game.reset()
    } else if (story.checkLastAnswer("I will sacrifice for nothing")) {
        game.setGameOverEffect(false, effects.bubbles)
        game.gameOver(false)
    }
}
statusbars.onZero(StatusBarKind.Health, function (status) {
    game.setGameOverEffect(false, effects.melt)
    game.gameOver(false)
})
statusbars.onZero(StatusBarKind.Shiva_Health, function (status) {
    music.stopAllSounds()
    music.play(music.createSong(assets.song`background`), music.PlaybackMode.LoopingInBackground)
    sprites.destroy(Shiva_image)
    sprites.destroy(Josh)
    level_3_end_dialogue()
    pause(1000)
    tiles.setCurrentTilemap(tilemap`level3`)
    scene.setBackgroundImage(assets.image`lv 3 end game background`)
    game.setDialogFrame(assets.image`dialogue frame 3`)
    game.showLongText("Impressive! You have saved the timeline!", DialogLayout.Center)
    game.setGameOverEffect(true, effects.confetti)
    game.gameOver(true)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    music.play(music.melodyPlayable(music.footstep), music.PlaybackMode.UntilDone)
    animation.runImageAnimation(
    Josh,
    assets.animation`MovingJoshRight`,
    200,
    true
    )
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Grass_3, function (sprite, otherSprite) {
    music.stopAllSounds()
    sprites.destroy(otherSprite, effects.rings, 500)
    music.play(music.createSong(hex`0078000408020306001c00010a006400f401640000040000000000000000000000000000000002540000000400010504000800010c08000c0001050c001000010c10001400010a14001800010c18001c00010c20002400010d24002800010f28002c0001142c003000011234003800011238003c0001113c004000010f07001c00020a006400f4016400000400000000000000000000000000000000035a0000000400011904000800012008000c0001190c001000012010001400011e14001800011b18001c00012020002400011e24002800012028002c00011b2c003000011930003400011b34003800011d38003c00011b3c004000011909010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c80030000800090001121000110001121800190001122000210001142800290001103400350001103800390001123c003d000114`), music.PlaybackMode.LoopingInBackground)
    story.printCharacterText("This is my strongest form, accept your fate", "Shiva")
    story.printCharacterText("Fate is on my own hands!", "Josh")
    Status_bar_3()
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Boss_2, function (sprite, otherSprite) {
    sprites.destroy(sprite, effects.spray, 500)
    Douji_HP.value += -5
})
function Josh2 () {
    Josh = sprites.create(assets.image`Josh`, SpriteKind.Player)
    for (let start of tiles.getTilesByType(assets.tile`myTile`)) {
        tiles.setTileAt(start, assets.tile`tile2`)
    }
    tiles.placeOnRandomTile(Josh, assets.tile`tile2`)
    controller.moveSprite(Josh, 100, 0)
    scene.cameraFollowSprite(Josh)
    Josh.ay = 500
}
info.onLifeZero(function () {
    game.setGameOverEffect(false, effects.melt)
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Grass_2, function (sprite, otherSprite) {
    music.stopAllSounds()
    sprites.destroy(otherSprite, effects.rings, 500)
    music.play(music.createSong(hex`0078000408020201001c000f05001202c102c20100040500280000006400280003140006020004300000000400010808000c00010f10001400010818001c00010f20002400010828002c00010f30003400010838003c00010f04001c00100500640000041e000004000000000000000000000000000a0400044f0000000400012404000800012a08000c00012a0c001000012a10001400012714001800012a18001c0001271c002000012428002c00011d2c00300001273000340002272a34003800012438003c00011d`), music.PlaybackMode.LoopingInBackground)
    story.printCharacterText("You are dead!!", "Douji")
    story.printCharacterText("Oh but have I died?", "Josh")
    Status_Bar_2()
})
sprites.onOverlap(SpriteKind.Spear_super, SpriteKind.Player, function (sprite, otherSprite) {
    sprites.destroy(sprite, effects.spray, 200)
    Josh_HP.value += -5
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Spear_super, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.spray, 200)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Boss_1, function (sprite, otherSprite) {
    sprites.destroy(sprite, effects.spray, 200)
    Daji_HP.value += -5
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.hearts, 200)
    music.play(music.stringPlayable("C E F C5 F B C5 - ", 900), music.PlaybackMode.UntilDone)
    info.changeLifeBy(1)
})
function Level_3 () {
    music.stopAllSounds()
    level = 3
    music.play(music.createSong(assets.song`background`), music.PlaybackMode.LoopingInBackground)
    scene.setBackgroundImage(assets.image`lv 3 background`)
    tiles.setCurrentTilemap(tilemap`level5`)
    for (let Value_4 of sprites.allOfKind(SpriteKind.Projectile)) {
        sprites.destroy(Value_4)
    }
    for (let Value_5 of sprites.allOfKind(SpriteKind.Food)) {
        sprites.destroy(Value_5)
    }
    for (let Value_6 of sprites.allOfKind(SpriteKind.Enemy)) {
        sprites.destroy(Value_6)
    }
    for (let Grass30 of tiles.getTilesByType(assets.tile`tile7`)) {
        Grass30_image = sprites.create(assets.image`call boss 3`, SpriteKind.Grass_3)
        tiles.placeOnTile(Grass30_image, Grass30)
        tiles.setTileAt(Grass30, assets.tile`transparency16`)
    }
    for (let Start30 of tiles.getTilesByType(assets.tile`myTile`)) {
        tiles.setTileAt(Start30, assets.tile`tile2`)
    }
    for (let Dirt30 of tiles.getTilesByType(assets.tile`tile1`)) {
        tiles.setTileAt(Dirt30, assets.tile`tile4`)
    }
    for (let Death of tiles.getTilesByType(assets.tile`myTile6`)) {
        Death_image = sprites.create(assets.image`death`, SpriteKind.Death)
        tiles.placeOnTile(Death_image, Death)
        tiles.setTileAt(Death, assets.tile`transparency16`)
    }
    for (let AddLive30 of tiles.getTilesByType(assets.tile`myTile5`)) {
        AddLive30_image = sprites.create(assets.image`3 add life`, SpriteKind.Food)
        tiles.placeOnTile(AddLive30_image, AddLive30)
        tiles.setTileAt(AddLive30, assets.tile`transparency16`)
        animation.runMovementAnimation(
        AddLive30_image,
        animation.animationPresets(animation.bobbing),
        2000,
        true
        )
    }
    for (let AddScore30 of tiles.getTilesByType(assets.tile`tile5`)) {
        AddScore30_image = sprites.create(assets.image`3 add score`, SpriteKind.Coin)
        tiles.placeOnTile(AddScore30_image, AddScore30)
        tiles.setTileAt(AddScore30, assets.tile`transparency16`)
        animation.runImageAnimation(
        AddScore30_image,
        [img`
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . 5 5 5 5 5 5 5 5 5 5 5 . . 
            . 5 5 5 5 5 5 5 5 4 4 5 5 5 . 
            . 5 5 5 5 5 5 5 5 5 5 4 5 5 . 
            5 5 5 5 5 5 5 5 5 5 5 5 4 5 5 
            5 5 5 5 5 5 5 5 5 5 5 5 4 5 5 
            5 5 5 5 5 f f e e 5 5 5 5 4 5 
            4 5 5 5 5 f f e e 5 5 5 5 4 5 
            4 4 5 5 5 f f f f 5 5 5 5 4 5 
            e 4 4 5 5 f f f f 5 5 5 5 4 5 
            e e 4 4 5 5 5 5 5 5 5 5 4 5 5 
            . e e 4 5 5 5 5 5 5 5 5 4 5 . 
            . e e e 4 5 5 5 5 5 4 4 5 5 . 
            . . e e e 4 4 5 5 5 5 5 5 . . 
            . . . . e e 4 5 5 5 5 . . . . 
            `,img`
            . . . . . 5 5 5 5 5 . . . . . 
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . . 5 5 5 5 5 4 4 5 5 . . . 
            . . 5 5 5 5 5 5 5 5 4 5 5 . . 
            . . 5 5 5 5 5 5 5 5 5 4 5 . . 
            . . 5 5 5 5 5 5 5 5 5 4 5 . . 
            . . 5 5 5 5 e e 5 5 5 4 5 . . 
            . . 5 5 5 5 e e 5 5 5 4 5 . . 
            . . 5 5 5 5 f f 5 5 5 4 5 . . 
            . . 5 5 5 5 f f 5 5 5 4 5 . . 
            . . 4 5 5 5 5 5 5 5 5 4 5 . . 
            . . e 4 5 5 5 5 5 5 4 5 5 . . 
            . . e 4 5 5 5 5 5 5 4 5 5 . . 
            . . . e 4 4 5 5 5 4 5 5 . . . 
            . . . . e e 4 5 5 5 5 . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . 5 5 5 5 . . . . . 
            . . . . . 5 5 4 5 5 5 . . . . 
            . . . . . 5 4 5 5 5 5 . . . . 
            . . . . . 5 4 5 5 5 5 . . . . 
            . . . . . 5 5 5 5 5 5 . . . . 
            . . . . . 5 4 5 e 5 5 . . . . 
            . . . . . 5 5 5 e 5 5 . . . . 
            . . . . . 5 5 5 f 5 5 . . . . 
            . . . . . 4 5 5 f 5 5 . . . . 
            . . . . . 4 4 5 5 5 5 . . . . 
            . . . . . e 4 5 5 5 5 . . . . 
            . . . . . e e 4 5 5 5 . . . . 
            . . . . . . e e 4 5 . . . . . 
            . . . . . . . e 4 . . . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . 5 5 5 5 . . . . . 
            . . . . . 5 5 5 4 5 5 . . . . 
            . . . . . 5 5 5 5 4 5 . . . . 
            . . . . . 5 5 5 5 4 5 . . . . 
            . . . . . 5 5 5 5 5 5 . . . . 
            . . . . . 5 5 e 5 4 5 . . . . 
            . . . . . 5 5 e 5 5 5 . . . . 
            . . . . . 5 5 f 5 5 5 . . . . 
            . . . . . 4 5 f 5 5 5 . . . . 
            . . . . . e 4 5 5 5 5 . . . . 
            . . . . . e e 5 5 5 5 . . . . 
            . . . . . e e 4 5 5 5 . . . . 
            . . . . . . e e 5 5 . . . . . 
            . . . . . . . e 4 . . . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 4 4 . . . . . . 
            . . . . . . . e e . . . . . . 
            `,img`
            . . . . . 5 5 5 5 5 . . . . . 
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . . 5 5 4 4 5 5 5 5 5 . . . 
            . . 5 5 4 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 e e 5 5 5 5 . . 
            . . 5 4 5 5 5 e e 5 5 5 5 . . 
            . . 5 4 5 5 5 f f 5 5 5 5 . . 
            . . 5 4 5 5 5 f f 5 5 5 5 . . 
            . . 4 4 5 5 5 5 5 5 5 5 5 . . 
            . . e e 4 5 5 5 5 5 5 5 5 . . 
            . . e e 4 5 5 5 5 5 5 5 5 . . 
            . . . e e e 4 4 5 5 5 5 . . . 
            . . . . e e e e 4 5 5 . . . . 
            `],
        100,
        true
        )
    }
    for (let small_boss30 of tiles.getTilesByType(assets.tile`tile3`)) {
        small_boss30_image = sprites.create(assets.image`3 enemy`, SpriteKind.Enemy)
        tiles.placeOnTile(small_boss30_image, small_boss30)
        tiles.setTileAt(small_boss30, assets.tile`transparency16`)
        animation.runImageAnimation(
        small_boss30_image,
        [img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f 1 9 f f . . . . 1 
            . . . 1 1 f 7 1 1 1 7 f . . 1 1 
            . . 6 1 6 7 7 6 6 6 1 1 f 1 1 1 
            . f 6 1 9 2 2 2 2 2 6 6 7 f 1 1 
            f 2 2 1 6 f 2 2 f 2 2 7 1 7 f 1 
            . f f 1 1 1 1 2 2 2 2 7 9 1 1 f 
            . . . f 6 1 6 1 2 2 2 7 7 7 1 1 
            . . f 8 b 2 2 2 9 6 1 6 7 7 f . 
            . f 1 8 8 b 2 b b 8 1 1 1 6 8 f 
            . 2 1 1 7 8 b 8 2 2 6 6 1 1 1 f 
            . 2 2 1 1 1 1 1 1 2 8 8 6 9 6 f 
            . . f 8 8 6 6 6 1 1 8 8 8 8 8 f 
            . f a 1 a a a a 9 6 a 1 1 a f . 
            . . f 6 1 1 1 a a a 6 6 1 f . . 
            . . . . 1 6 6 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . 1 1 1 1 1 1 . . . 
            . 1 6 9 1 6 6 1 1 6 6 6 6 1 1 1 
            . 1 6 6 6 6 9 6 1 1 1 9 6 6 1 1 
            . 1 1 1 6 6 9 9 6 6 6 1 1 6 1 1 
            . 6 9 1 1 6 6 6 6 9 6 6 6 6 1 1 
            f 2 6 6 1 1 9 1 6 6 9 6 6 6 6 1 
            . f f 6 6 6 6 1 1 1 1 1 6 6 9 6 
            . . . 6 6 6 6 6 6 6 6 1 1 1 1 1 
            . . f 1 6 6 6 6 9 6 6 6 6 6 6 6 
            . f 8 1 1 1 6 6 6 6 9 6 6 6 6 6 
            . 2 2 6 6 1 1 9 6 6 6 6 6 6 6 6 
            . 2 2 9 6 6 6 1 1 1 9 1 1 1 1 1 
            . . f 6 9 6 6 6 6 6 6 6 6 6 6 6 
            . f 6 1 1 1 1 6 6 9 6 6 9 6 6 . 
            . . 6 6 9 6 1 1 1 1 1 6 9 f . . 
            . . 1 1 6 6 9 6 6 6 6 6 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f 1 9 f f . . . . 1 
            . . . 1 1 f 7 1 1 1 7 f . . 1 1 
            . . 6 1 6 7 7 6 6 6 1 1 f 1 1 1 
            . f 6 1 9 2 2 2 2 2 6 6 7 f 1 1 
            f 2 2 1 6 f 2 2 f 2 2 7 1 7 f 1 
            . f f 1 1 1 1 2 2 2 2 7 9 1 1 f 
            . . . f 6 1 6 1 2 2 2 7 7 7 1 1 
            . . f 8 b 2 2 2 9 6 1 6 7 7 f . 
            . f 1 8 8 b 2 b b 8 1 1 1 6 8 f 
            . 2 1 1 7 8 b 8 2 2 6 6 1 1 1 f 
            . 2 2 1 1 1 1 1 1 2 8 8 6 9 6 f 
            . . f 8 8 6 6 6 1 1 8 8 8 8 8 f 
            . f a 1 a a a a 9 6 a 1 1 a f . 
            . . f 6 1 1 1 a a a 6 6 1 f . . 
            . . . . 1 6 6 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f f f f f . . . . 1 
            . . . 1 1 f 7 7 7 7 7 f . . 1 1 
            . . . 1 f 7 7 7 7 7 7 7 f 1 1 1 
            . f f f 2 2 2 2 2 2 7 7 7 f 1 1 
            f 2 2 2 2 f 2 2 f 2 2 7 7 7 f 1 
            . f f f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . . f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . f 8 b 2 2 2 2 b b 7 7 7 f . 
            . f 8 8 8 b 2 b b 8 8 b b f 8 f 
            . 2 2 8 8 8 b 8 2 2 8 8 8 8 8 f 
            . 2 2 8 8 8 8 8 2 2 8 8 8 8 8 f 
            . . f 8 8 8 8 8 8 8 8 8 8 8 8 f 
            . f a a a a a a a a a a a a f . 
            . . f f a a a a a a a a a f . . 
            . . . . 2 2 2 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f f f f f . . . . 1 
            . . . 1 1 f 7 7 7 7 7 f . . 1 1 
            . . . 1 f 7 7 7 7 7 7 7 f 1 1 1 
            . f f f 2 2 2 2 2 2 7 7 7 f 1 1 
            f 2 2 2 2 f 2 2 f 2 2 7 7 7 f 1 
            . f f f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . . f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . f 8 b 2 2 2 2 b b 7 7 7 f . 
            . f 8 8 8 b 2 b b 8 8 b b f 8 f 
            . 2 2 8 8 8 b 8 2 2 8 8 8 8 8 f 
            . 2 2 8 8 8 8 8 2 2 8 8 8 8 8 f 
            . . f 8 8 8 8 8 8 8 8 8 8 8 8 f 
            . f a a a a a a a a a a a a f . 
            . . f f a a a a a a a a a f . . 
            . . . . 2 2 2 f f 2 2 2 f . . . 
            `],
        500,
        true
        )
        small_boss30_image.vx = -30
        small_boss30_image.setBounceOnWall(true)
    }
    for (let Boss_Shiva of tiles.getTilesByType(assets.tile`myTile7`)) {
        Shiva_image = sprites.create(assets.image`Shiva`, SpriteKind.Boss_3)
        tiles.placeOnTile(Shiva_image, Boss_Shiva)
        tiles.setTileAt(Boss_Shiva, assets.tile`transparency16`)
    }
}
statusbars.onZero(StatusBarKind.Douji_Health, function (status) {
    music.stopAllSounds()
    music.play(music.createSong(assets.song`background`), music.PlaybackMode.LoopingInBackground)
    sprites.destroy(Boss_Douji)
    sprites.destroy(Josh)
    level_2_end_dialogue()
    pause(1000)
    tiles.setCurrentTilemap(tilemap`level3`)
    scene.setBackgroundImage(assets.image`lv 1 end lv background`)
    game.setDialogFrame(assets.image`dialogue frame 2`)
    game.showLongText("The 3rd Soul: Shiva, The cosmic destroyer", DialogLayout.Top)
    pause(1000)
    Level_3()
    Josh2()
})
function Level_2 () {
    music.stopAllSounds()
    level = 2
    music.play(music.createSong(assets.song`background`), music.PlaybackMode.LoopingInBackground)
    scene.setBackgroundImage(assets.image`lv 2 background`)
    tiles.setCurrentTilemap(tilemap`level4`)
    for (let Value_1 of sprites.allOfKind(SpriteKind.Projectile)) {
        sprites.destroy(Value_1)
    }
    for (let Value_2 of sprites.allOfKind(SpriteKind.Food)) {
        sprites.destroy(Value_2)
    }
    for (let Value_3 of sprites.allOfKind(SpriteKind.Enemy)) {
        sprites.destroy(Value_3)
    }
    for (let stop20 of tiles.getTilesByType(assets.tile`myTile3`)) {
        tiles.setTileAt(stop20, assets.tile`myTile2`)
    }
    for (let grass20 of tiles.getTilesByType(assets.tile`tile7`)) {
        grass20_image = sprites.create(assets.image`call boss 2`, SpriteKind.Grass_2)
        tiles.placeOnTile(grass20_image, grass20)
        tiles.setTileAt(grass20, assets.tile`transparency16`)
    }
    for (let start20 of tiles.getTilesByType(assets.tile`myTile`)) {
        tiles.setTileAt(start20, assets.tile`tile2`)
    }
    for (let dirt20 of tiles.getTilesByType(assets.tile`tile1`)) {
        tiles.setTileAt(dirt20, assets.tile`tile4`)
    }
    for (let AddLive20 of tiles.getTilesByType(assets.tile`myTile5`)) {
        AddLive20_image = sprites.create(assets.image`2 add life`, SpriteKind.Food)
        tiles.placeOnTile(AddLive20_image, AddLive20)
        tiles.setTileAt(AddLive20, assets.tile`transparency16`)
        animation.runMovementAnimation(
        AddLive20_image,
        animation.animationPresets(animation.bobbing),
        2000,
        true
        )
    }
    for (let AddScore20 of tiles.getTilesByType(assets.tile`tile5`)) {
        AddScore20_image = sprites.create(assets.image`2 add score`, SpriteKind.Coin)
        tiles.placeOnTile(AddScore20_image, AddScore20)
        tiles.setTileAt(AddScore20, assets.tile`transparency16`)
        animation.runImageAnimation(
        AddScore20_image,
        [img`
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . 5 5 5 5 5 5 5 5 5 5 5 . . 
            . 5 5 5 5 5 5 5 5 4 4 5 5 5 . 
            . 5 5 5 5 5 5 5 5 5 5 4 5 5 . 
            5 5 5 5 5 5 5 5 5 5 5 5 4 5 5 
            5 5 5 5 5 5 5 5 5 5 5 5 4 5 5 
            5 5 5 5 5 f f e e 5 5 5 5 4 5 
            4 5 5 5 5 f f e e 5 5 5 5 4 5 
            4 4 5 5 5 f f f f 5 5 5 5 4 5 
            e 4 4 5 5 f f f f 5 5 5 5 4 5 
            e e 4 4 5 5 5 5 5 5 5 5 4 5 5 
            . e e 4 5 5 5 5 5 5 5 5 4 5 . 
            . e e e 4 5 5 5 5 5 4 4 5 5 . 
            . . e e e 4 4 5 5 5 5 5 5 . . 
            . . . . e e 4 5 5 5 5 . . . . 
            `,img`
            . . . . . 5 5 5 5 5 . . . . . 
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . . 5 5 5 5 5 4 4 5 5 . . . 
            . . 5 5 5 5 5 5 5 5 4 5 5 . . 
            . . 5 5 5 5 5 5 5 5 5 4 5 . . 
            . . 5 5 5 5 5 5 5 5 5 4 5 . . 
            . . 5 5 5 5 e e 5 5 5 4 5 . . 
            . . 5 5 5 5 e e 5 5 5 4 5 . . 
            . . 5 5 5 5 f f 5 5 5 4 5 . . 
            . . 5 5 5 5 f f 5 5 5 4 5 . . 
            . . 4 5 5 5 5 5 5 5 5 4 5 . . 
            . . e 4 5 5 5 5 5 5 4 5 5 . . 
            . . e 4 5 5 5 5 5 5 4 5 5 . . 
            . . . e 4 4 5 5 5 4 5 5 . . . 
            . . . . e e 4 5 5 5 5 . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . 5 5 5 5 . . . . . 
            . . . . . 5 5 4 5 5 5 . . . . 
            . . . . . 5 4 5 5 5 5 . . . . 
            . . . . . 5 4 5 5 5 5 . . . . 
            . . . . . 5 5 5 5 5 5 . . . . 
            . . . . . 5 4 5 e 5 5 . . . . 
            . . . . . 5 5 5 e 5 5 . . . . 
            . . . . . 5 5 5 f 5 5 . . . . 
            . . . . . 4 5 5 f 5 5 . . . . 
            . . . . . 4 4 5 5 5 5 . . . . 
            . . . . . e 4 5 5 5 5 . . . . 
            . . . . . e e 4 5 5 5 . . . . 
            . . . . . . e e 4 5 . . . . . 
            . . . . . . . e 4 . . . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . 5 5 5 5 . . . . . 
            . . . . . 5 5 5 4 5 5 . . . . 
            . . . . . 5 5 5 5 4 5 . . . . 
            . . . . . 5 5 5 5 4 5 . . . . 
            . . . . . 5 5 5 5 5 5 . . . . 
            . . . . . 5 5 e 5 4 5 . . . . 
            . . . . . 5 5 e 5 5 5 . . . . 
            . . . . . 5 5 f 5 5 5 . . . . 
            . . . . . 4 5 f 5 5 5 . . . . 
            . . . . . e 4 5 5 5 5 . . . . 
            . . . . . e e 5 5 5 5 . . . . 
            . . . . . e e 4 5 5 5 . . . . 
            . . . . . . e e 5 5 . . . . . 
            . . . . . . . e 4 . . . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 4 4 . . . . . . 
            . . . . . . . e e . . . . . . 
            `,img`
            . . . . . 5 5 5 5 5 . . . . . 
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . . 5 5 4 4 5 5 5 5 5 . . . 
            . . 5 5 4 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 e e 5 5 5 5 . . 
            . . 5 4 5 5 5 e e 5 5 5 5 . . 
            . . 5 4 5 5 5 f f 5 5 5 5 . . 
            . . 5 4 5 5 5 f f 5 5 5 5 . . 
            . . 4 4 5 5 5 5 5 5 5 5 5 . . 
            . . e e 4 5 5 5 5 5 5 5 5 . . 
            . . e e 4 5 5 5 5 5 5 5 5 . . 
            . . . e e e 4 4 5 5 5 5 . . . 
            . . . . e e e e 4 5 5 . . . . 
            `],
        100,
        true
        )
    }
    for (let small_boss20 of tiles.getTilesByType(assets.tile`tile3`)) {
        small_boss20_image = sprites.create(assets.image`2 enemy`, SpriteKind.Enemy)
        tiles.placeOnTile(small_boss20_image, small_boss20)
        tiles.setTileAt(small_boss20, assets.tile`transparency16`)
        animation.runImageAnimation(
        small_boss20_image,
        [img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f 1 9 f f . . . . 1 
            . . . 1 1 f 7 1 1 1 7 f . . 1 1 
            . . 6 1 6 7 7 6 6 6 1 1 f 1 1 1 
            . f 6 1 9 2 2 2 2 2 6 6 7 f 1 1 
            f 2 2 1 6 f 2 2 f 2 2 7 1 7 f 1 
            . f f 1 1 1 1 2 2 2 2 7 9 1 1 f 
            . . . f 6 1 6 1 2 2 2 7 7 7 1 1 
            . . f 8 b 2 2 2 9 6 1 6 7 7 f . 
            . f 1 8 8 b 2 b b 8 1 1 1 6 8 f 
            . 2 1 1 7 8 b 8 2 2 6 6 1 1 1 f 
            . 2 2 1 1 1 1 1 1 2 8 8 6 9 6 f 
            . . f 8 8 6 6 6 1 1 8 8 8 8 8 f 
            . f a 1 a a a a 9 6 a 1 1 a f . 
            . . f 6 1 1 1 a a a 6 6 1 f . . 
            . . . . 1 6 6 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . 1 1 1 1 1 1 . . . 
            . 1 6 9 1 6 6 1 1 6 6 6 6 1 1 1 
            . 1 6 6 6 6 9 6 1 1 1 9 6 6 1 1 
            . 1 1 1 6 6 9 9 6 6 6 1 1 6 1 1 
            . 6 9 1 1 6 6 6 6 9 6 6 6 6 1 1 
            f 2 6 6 1 1 9 1 6 6 9 6 6 6 6 1 
            . f f 6 6 6 6 1 1 1 1 1 6 6 9 6 
            . . . 6 6 6 6 6 6 6 6 1 1 1 1 1 
            . . f 1 6 6 6 6 9 6 6 6 6 6 6 6 
            . f 8 1 1 1 6 6 6 6 9 6 6 6 6 6 
            . 2 2 6 6 1 1 9 6 6 6 6 6 6 6 6 
            . 2 2 9 6 6 6 1 1 1 9 1 1 1 1 1 
            . . f 6 9 6 6 6 6 6 6 6 6 6 6 6 
            . f 6 1 1 1 1 6 6 9 6 6 9 6 6 . 
            . . 6 6 9 6 1 1 1 1 1 6 9 f . . 
            . . 1 1 6 6 9 6 6 6 6 6 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f 1 9 f f . . . . 1 
            . . . 1 1 f 7 1 1 1 7 f . . 1 1 
            . . 6 1 6 7 7 6 6 6 1 1 f 1 1 1 
            . f 6 1 9 2 2 2 2 2 6 6 7 f 1 1 
            f 2 2 1 6 f 2 2 f 2 2 7 1 7 f 1 
            . f f 1 1 1 1 2 2 2 2 7 9 1 1 f 
            . . . f 6 1 6 1 2 2 2 7 7 7 1 1 
            . . f 8 b 2 2 2 9 6 1 6 7 7 f . 
            . f 1 8 8 b 2 b b 8 1 1 1 6 8 f 
            . 2 1 1 7 8 b 8 2 2 6 6 1 1 1 f 
            . 2 2 1 1 1 1 1 1 2 8 8 6 9 6 f 
            . . f 8 8 6 6 6 1 1 8 8 8 8 8 f 
            . f a 1 a a a a 9 6 a 1 1 a f . 
            . . f 6 1 1 1 a a a 6 6 1 f . . 
            . . . . 1 6 6 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f f f f f . . . . 1 
            . . . 1 1 f 7 7 7 7 7 f . . 1 1 
            . . . 1 f 7 7 7 7 7 7 7 f 1 1 1 
            . f f f 2 2 2 2 2 2 7 7 7 f 1 1 
            f 2 2 2 2 f 2 2 f 2 2 7 7 7 f 1 
            . f f f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . . f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . f 8 b 2 2 2 2 b b 7 7 7 f . 
            . f 8 8 8 b 2 b b 8 8 b b f 8 f 
            . 2 2 8 8 8 b 8 2 2 8 8 8 8 8 f 
            . 2 2 8 8 8 8 8 2 2 8 8 8 8 8 f 
            . . f 8 8 8 8 8 8 8 8 8 8 8 8 f 
            . f a a a a a a a a a a a a f . 
            . . f f a a a a a a a a a f . . 
            . . . . 2 2 2 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f f f f f . . . . 1 
            . . . 1 1 f 7 7 7 7 7 f . . 1 1 
            . . . 1 f 7 7 7 7 7 7 7 f 1 1 1 
            . f f f 2 2 2 2 2 2 7 7 7 f 1 1 
            f 2 2 2 2 f 2 2 f 2 2 7 7 7 f 1 
            . f f f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . . f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . f 8 b 2 2 2 2 b b 7 7 7 f . 
            . f 8 8 8 b 2 b b 8 8 b b f 8 f 
            . 2 2 8 8 8 b 8 2 2 8 8 8 8 8 f 
            . 2 2 8 8 8 8 8 2 2 8 8 8 8 8 f 
            . . f 8 8 8 8 8 8 8 8 8 8 8 8 f 
            . f a a a a a a a a a a a a f . 
            . . f f a a a a a a a a a f . . 
            . . . . 2 2 2 f f 2 2 2 f . . . 
            `],
        500,
        true
        )
        small_boss20_image.vx = -30
        small_boss20_image.setBounceOnWall(true)
    }
    Boss_Douji = sprites.create(assets.image`Shuten Douji`, SpriteKind.Boss_2)
    tiles.placeOnTile(Boss_Douji, tiles.getTileLocation(135, 36))
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Grass_1, function (sprite, otherSprite) {
    music.stopAllSounds()
    sprites.destroy(otherSprite, effects.rings, 500)
    music.play(music.createSong(hex`0078000408020202001c000c960064006d019001000478002c010000640032000000000a060005420000000400012008000c00011d10001400012414001800011d18001c0001271c002000012a28002c0001202c003000012430003400012034003800011d38003c00011d08001c000e050046006603320000040a002d0000006400140001320002010002300000000400010808000c00010f10001400010818001c00010f20002400010828002c00010f30003400010838003c00010f`), music.PlaybackMode.LoopingInBackground)
    story.printCharacterText("Accept my temptations, haha", "Daji")
    story.printCharacterText("No way", "Josh")
    Status_Bar_1()
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.spray, 500)
    info.changeScoreBy(3)
})
function level_1 () {
    level = 1
    music.play(music.createSong(assets.song`background`), music.PlaybackMode.LoopingInBackground)
    scene.setBackgroundImage(assets.image`lv 1 background`)
    tiles.setCurrentTilemap(tilemap`level1`)
    for (let stop of tiles.getTilesByType(assets.tile`myTile3`)) {
        tiles.setTileAt(stop, assets.tile`myTile2`)
    }
    for (let Grass of tiles.getTilesByType(assets.tile`tile7`)) {
        Grass_image = sprites.create(assets.image`call boss 1`, SpriteKind.Grass_1)
        tiles.placeOnTile(Grass_image, Grass)
        tiles.setTileAt(Grass, assets.tile`transparency16`)
    }
    for (let start of tiles.getTilesByType(assets.tile`myTile`)) {
        tiles.setTileAt(start, assets.tile`tile2`)
    }
    for (let Dirt of tiles.getTilesByType(assets.tile`tile1`)) {
        tiles.setTileAt(Dirt, assets.tile`tile4`)
    }
    for (let AddLive of tiles.getTilesByType(assets.tile`myTile5`)) {
        AddLive_image = sprites.create(assets.image`add life`, SpriteKind.Food)
        tiles.placeOnTile(AddLive_image, AddLive)
        tiles.setTileAt(AddLive, assets.tile`transparency16`)
        animation.runMovementAnimation(
        AddLive_image,
        animation.animationPresets(animation.bobbing),
        2000,
        true
        )
    }
    for (let AddScore of tiles.getTilesByType(assets.tile`tile5`)) {
        AddScore_image = sprites.create(assets.image`add score`, SpriteKind.Coin)
        tiles.placeOnTile(AddScore_image, AddScore)
        tiles.setTileAt(AddScore, assets.tile`transparency16`)
        animation.runImageAnimation(
        AddScore_image,
        [img`
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . 5 5 5 5 5 5 5 5 5 5 5 . . 
            . 5 5 5 5 5 5 5 5 4 4 5 5 5 . 
            . 5 5 5 5 5 5 5 5 5 5 4 5 5 . 
            5 5 5 5 5 5 5 5 5 5 5 5 4 5 5 
            5 5 5 5 5 5 5 5 5 5 5 5 4 5 5 
            5 5 5 5 5 f f e e 5 5 5 5 4 5 
            4 5 5 5 5 f f e e 5 5 5 5 4 5 
            4 4 5 5 5 f f f f 5 5 5 5 4 5 
            e 4 4 5 5 f f f f 5 5 5 5 4 5 
            e e 4 4 5 5 5 5 5 5 5 5 4 5 5 
            . e e 4 5 5 5 5 5 5 5 5 4 5 . 
            . e e e 4 5 5 5 5 5 4 4 5 5 . 
            . . e e e 4 4 5 5 5 5 5 5 . . 
            . . . . e e 4 5 5 5 5 . . . . 
            `,img`
            . . . . . 5 5 5 5 5 . . . . . 
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . . 5 5 5 5 5 4 4 5 5 . . . 
            . . 5 5 5 5 5 5 5 5 4 5 5 . . 
            . . 5 5 5 5 5 5 5 5 5 4 5 . . 
            . . 5 5 5 5 5 5 5 5 5 4 5 . . 
            . . 5 5 5 5 e e 5 5 5 4 5 . . 
            . . 5 5 5 5 e e 5 5 5 4 5 . . 
            . . 5 5 5 5 f f 5 5 5 4 5 . . 
            . . 5 5 5 5 f f 5 5 5 4 5 . . 
            . . 4 5 5 5 5 5 5 5 5 4 5 . . 
            . . e 4 5 5 5 5 5 5 4 5 5 . . 
            . . e 4 5 5 5 5 5 5 4 5 5 . . 
            . . . e 4 4 5 5 5 4 5 5 . . . 
            . . . . e e 4 5 5 5 5 . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . 5 5 5 5 . . . . . 
            . . . . . 5 5 4 5 5 5 . . . . 
            . . . . . 5 4 5 5 5 5 . . . . 
            . . . . . 5 4 5 5 5 5 . . . . 
            . . . . . 5 5 5 5 5 5 . . . . 
            . . . . . 5 4 5 e 5 5 . . . . 
            . . . . . 5 5 5 e 5 5 . . . . 
            . . . . . 5 5 5 f 5 5 . . . . 
            . . . . . 4 5 5 f 5 5 . . . . 
            . . . . . 4 4 5 5 5 5 . . . . 
            . . . . . e 4 5 5 5 5 . . . . 
            . . . . . e e 4 5 5 5 . . . . 
            . . . . . . e e 4 5 . . . . . 
            . . . . . . . e 4 . . . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . 5 5 5 5 . . . . . 
            . . . . . 5 5 5 4 5 5 . . . . 
            . . . . . 5 5 5 5 4 5 . . . . 
            . . . . . 5 5 5 5 4 5 . . . . 
            . . . . . 5 5 5 5 5 5 . . . . 
            . . . . . 5 5 e 5 4 5 . . . . 
            . . . . . 5 5 e 5 5 5 . . . . 
            . . . . . 5 5 f 5 5 5 . . . . 
            . . . . . 4 5 f 5 5 5 . . . . 
            . . . . . e 4 5 5 5 5 . . . . 
            . . . . . e e 5 5 5 5 . . . . 
            . . . . . e e 4 5 5 5 . . . . 
            . . . . . . e e 5 5 . . . . . 
            . . . . . . . e 4 . . . . . . 
            `,img`
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 5 5 . . . . . . 
            . . . . . . . 4 4 . . . . . . 
            . . . . . . . e e . . . . . . 
            `,img`
            . . . . . 5 5 5 5 5 . . . . . 
            . . . . 5 5 5 5 5 5 5 . . . . 
            . . . 5 5 4 4 5 5 5 5 5 . . . 
            . . 5 5 4 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 5 5 5 5 5 5 . . 
            . . 5 4 5 5 5 e e 5 5 5 5 . . 
            . . 5 4 5 5 5 e e 5 5 5 5 . . 
            . . 5 4 5 5 5 f f 5 5 5 5 . . 
            . . 5 4 5 5 5 f f 5 5 5 5 . . 
            . . 4 4 5 5 5 5 5 5 5 5 5 . . 
            . . e e 4 5 5 5 5 5 5 5 5 . . 
            . . e e 4 5 5 5 5 5 5 5 5 . . 
            . . . e e e 4 4 5 5 5 5 . . . 
            . . . . e e e e 4 5 5 . . . . 
            `],
        100,
        true
        )
    }
    for (let small_boss of tiles.getTilesByType(assets.tile`tile3`)) {
        small_boss_image = sprites.create(assets.image`enemy`, SpriteKind.Enemy)
        tiles.placeOnTile(small_boss_image, small_boss)
        tiles.setTileAt(small_boss, assets.tile`transparency16`)
        animation.runImageAnimation(
        small_boss_image,
        [img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f 1 9 f f . . . . 1 
            . . . 1 1 f 7 1 1 1 7 f . . 1 1 
            . . 6 1 6 7 7 6 6 6 1 1 f 1 1 1 
            . f 6 1 9 2 2 2 2 2 6 6 7 f 1 1 
            f 2 2 1 6 f 2 2 f 2 2 7 1 7 f 1 
            . f f 1 1 1 1 2 2 2 2 7 9 1 1 f 
            . . . f 6 1 6 1 2 2 2 7 7 7 1 1 
            . . f 8 b 2 2 2 9 6 1 6 7 7 f . 
            . f 1 8 8 b 2 b b 8 1 1 1 6 8 f 
            . 2 1 1 7 8 b 8 2 2 6 6 1 1 1 f 
            . 2 2 1 1 1 1 1 1 2 8 8 6 9 6 f 
            . . f 8 8 6 6 6 1 1 8 8 8 8 8 f 
            . f a 1 a a a a 9 6 a 1 1 a f . 
            . . f 6 1 1 1 a a a 6 6 1 f . . 
            . . . . 1 6 6 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . 1 1 1 1 1 1 . . . 
            . 1 6 9 1 6 6 1 1 6 6 6 6 1 1 1 
            . 1 6 6 6 6 9 6 1 1 1 9 6 6 1 1 
            . 1 1 1 6 6 9 9 6 6 6 1 1 6 1 1 
            . 6 9 1 1 6 6 6 6 9 6 6 6 6 1 1 
            f 2 6 6 1 1 9 1 6 6 9 6 6 6 6 1 
            . f f 6 6 6 6 1 1 1 1 1 6 6 9 6 
            . . . 6 6 6 6 6 6 6 6 1 1 1 1 1 
            . . f 1 6 6 6 6 9 6 6 6 6 6 6 6 
            . f 8 1 1 1 6 6 6 6 9 6 6 6 6 6 
            . 2 2 6 6 1 1 9 6 6 6 6 6 6 6 6 
            . 2 2 9 6 6 6 1 1 1 9 1 1 1 1 1 
            . . f 6 9 6 6 6 6 6 6 6 6 6 6 6 
            . f 6 1 1 1 1 6 6 9 6 6 9 6 6 . 
            . . 6 6 9 6 1 1 1 1 1 6 9 f . . 
            . . 1 1 6 6 9 6 6 6 6 6 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f 1 9 f f . . . . 1 
            . . . 1 1 f 7 1 1 1 7 f . . 1 1 
            . . 6 1 6 7 7 6 6 6 1 1 f 1 1 1 
            . f 6 1 9 2 2 2 2 2 6 6 7 f 1 1 
            f 2 2 1 6 f 2 2 f 2 2 7 1 7 f 1 
            . f f 1 1 1 1 2 2 2 2 7 9 1 1 f 
            . . . f 6 1 6 1 2 2 2 7 7 7 1 1 
            . . f 8 b 2 2 2 9 6 1 6 7 7 f . 
            . f 1 8 8 b 2 b b 8 1 1 1 6 8 f 
            . 2 1 1 7 8 b 8 2 2 6 6 1 1 1 f 
            . 2 2 1 1 1 1 1 1 2 8 8 6 9 6 f 
            . . f 8 8 6 6 6 1 1 8 8 8 8 8 f 
            . f a 1 a a a a 9 6 a 1 1 a f . 
            . . f 6 1 1 1 a a a 6 6 1 f . . 
            . . . . 1 6 6 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f f f f f . . . . 1 
            . . . 1 1 f 7 7 7 7 7 f . . 1 1 
            . . . 1 f 7 7 7 7 7 7 7 f 1 1 1 
            . f f f 2 2 2 2 2 2 7 7 7 f 1 1 
            f 2 2 2 2 f 2 2 f 2 2 7 7 7 f 1 
            . f f f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . . f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . f 8 b 2 2 2 2 b b 7 7 7 f . 
            . f 8 8 8 b 2 b b 8 8 b b f 8 f 
            . 2 2 8 8 8 b 8 2 2 8 8 8 8 8 f 
            . 2 2 8 8 8 8 8 2 2 8 8 8 8 8 f 
            . . f 8 8 8 8 8 8 8 8 8 8 8 8 f 
            . f a a a a a a a a a a a a f . 
            . . f f a a a a a a a a a f . . 
            . . . . 2 2 2 f f 2 2 2 f . . . 
            `,img`
            . . . . . . . . . . . . . . . . 
            . . . 1 1 . f f f f f . . . . 1 
            . . . 1 1 f 7 7 7 7 7 f . . 1 1 
            . . . 1 f 7 7 7 7 7 7 7 f 1 1 1 
            . f f f 2 2 2 2 2 2 7 7 7 f 1 1 
            f 2 2 2 2 f 2 2 f 2 2 7 7 7 f 1 
            . f f f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . . f 2 2 2 2 2 2 2 7 7 7 7 f 
            . . f 8 b 2 2 2 2 b b 7 7 7 f . 
            . f 8 8 8 b 2 b b 8 8 b b f 8 f 
            . 2 2 8 8 8 b 8 2 2 8 8 8 8 8 f 
            . 2 2 8 8 8 8 8 2 2 8 8 8 8 8 f 
            . . f 8 8 8 8 8 8 8 8 8 8 8 8 f 
            . f a a a a a a a a a a a a f . 
            . . f f a a a a a a a a a f . . 
            . . . . 2 2 2 f f 2 2 2 f . . . 
            `],
        500,
        true
        )
        small_boss_image.vx = -30
        small_boss_image.setBounceOnWall(true)
    }
    Boss_Daji = sprites.create(assets.image`Daji`, SpriteKind.Boss_1)
    tiles.placeOnTile(Boss_Daji, tiles.getTileLocation(135, 38))
}
sprites.onOverlap(SpriteKind.Spear, SpriteKind.Player, function (sprite, otherSprite) {
    sprites.destroy(sprite, effects.spray, 200)
    Josh_HP.value += -3
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.bubbles, 200)
    info.changeLifeBy(-1)
})
let Shiva_spear: Sprite = null
let Douji_spear: Sprite = null
let Daji_spear: Sprite = null
let small_boss_image: Sprite = null
let AddScore_image: Sprite = null
let AddLive_image: Sprite = null
let Grass_image: Sprite = null
let small_boss20_image: Sprite = null
let AddScore20_image: Sprite = null
let AddLive20_image: Sprite = null
let grass20_image: Sprite = null
let small_boss30_image: Sprite = null
let AddScore30_image: Sprite = null
let AddLive30_image: Sprite = null
let Death_image: Sprite = null
let Grass30_image: Sprite = null
let Shiva_image: Sprite = null
let Daji_HP: StatusBarSprite = null
let Shiva_HP: StatusBarSprite = null
let Boss_Douji: Sprite = null
let Josh_HP: StatusBarSprite = null
let Douji_HP: StatusBarSprite = null
let Boss_Daji: Sprite = null
let projectile: Sprite = null
let Josh: Sprite = null
let GameON = false
let DoubleJump = 0
let level = 0
level = 0
let DamageRate = 1
DoubleJump = 0
GameON = false
Start()
level_1()
Josh2()
Open_Dialogue()
info.setLife(3)
game.onUpdate(function () {
    if (Josh.isHittingTile(CollisionDirection.Bottom)) {
        DoubleJump = 1
    }
})
game.onUpdateInterval(1000, function () {
    if (level == 1) {
        if (Josh.x < Boss_Daji.x) {
            Daji_spear = sprites.createProjectileFromSprite(assets.image`Daji right`, Boss_Daji, -80, 0)
            Daji_spear.setKind(SpriteKind.Spear)
            Daji_spear.y += randint(-20, 20)
        } else {
            Daji_spear = sprites.createProjectileFromSprite(assets.image`Daji left`, Boss_Daji, 80, 0)
            Daji_spear.setKind(SpriteKind.Spear)
            Daji_spear.y += randint(-20, 20)
        }
        Daji_spear.follow(Josh)
    }
    if (level == 2) {
        if (Josh.x < Boss_Douji.x) {
            Douji_spear = sprites.createProjectileFromSprite(assets.image`Douji right`, Boss_Douji, -80, 0)
            Douji_spear.setKind(SpriteKind.Spear)
            Douji_spear.y += randint(-20, 20)
        } else {
            Douji_spear = sprites.createProjectileFromSprite(assets.image`Douji left`, Boss_Douji, -80, 0)
            Douji_spear.setKind(SpriteKind.Spear)
            Douji_spear.y += randint(-20, 20)
        }
        Douji_spear.follow(Josh)
    }
    if (level == 3) {
        let Boss_Shiva: Sprite = null
        if (Josh.x < Boss_Shiva.x) {
            Shiva_spear = sprites.createProjectileFromSprite(assets.image`Shiva right`, Boss_Shiva, -80, 0)
            Shiva_spear.setKind(SpriteKind.Spear_super)
            Shiva_spear.y += randint(-20, 20)
        } else {
            Shiva_spear = sprites.createProjectileFromSprite(assets.image`Shiva left`, Boss_Shiva, -80, 0)
            Shiva_spear.setKind(SpriteKind.Spear_super)
            Shiva_spear.y += randint(-20, 20)
        }
        Shiva_spear.follow(Josh)
    }
})
