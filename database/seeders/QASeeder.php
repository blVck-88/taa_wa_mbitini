<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Committee;
use App\Models\CommitteeMember;
use App\Models\Post;
use App\Models\Event;
use App\Models\Document;
use App\Models\Comment;
use App\Models\Reaction;
use Illuminate\Support\Str;
use Faker\Factory as Faker;

class QASeeder extends Seeder
{
    public function run(): void
    {
        $faker = Faker::create();

        $this->command->info('Starting QA Data Seeding...');

        // 1. Create 20 Users for the Directory
        $users = User::factory(20)->create();
        $this->command->info('Created 20 sample users.');

        // 2. Create 3 Committees
        $committeesData = [
            ['name' => 'Welfare Committee', 'icon' => 'Heart', 'desc' => 'Oversees community welfare and support programs.'],
            ['name' => 'Security Committee', 'icon' => 'ShieldCheck', 'desc' => 'Manages local neighborhood watch and security liaison.'],
            ['name' => 'Development Committee', 'icon' => 'TrendingUp', 'desc' => 'Coordinates infrastructural projects and fund drives.'],
        ];

        $committees = [];
        foreach ($committeesData as $c) {
            $committees[] = Committee::create([
                'name' => $c['name'],
                'description' => $c['desc'],
                'icon' => $c['icon'],
                'contact_email' => strtolower(str_replace(' ', '', $c['name'])) . '@taawambitini.com',
            ]);
        }

        // Assign members to committees
        $roles = ['Chairman', 'Secretary', 'Treasurer', 'Member', 'Member'];
        foreach ($committees as $committee) {
            // Pick 5 random users for each committee
            $committeeUsers = $users->random(5);
            foreach ($committeeUsers as $index => $user) {
                CommitteeMember::create([
                    'committee_id' => $committee->id,
                    'user_id' => $user->id,
                    'role' => $roles[$index],
                    'is_active' => true,
                ]);
            }
        }
        $this->command->info('Created Committees and assigned members.');

        // 3. Create Blog Posts
        $posts = [];
        for ($i = 1; $i <= 10; $i++) {
            $title = $faker->sentence(6);
            $posts[] = Post::create([
                'title' => $title,
                'slug' => Str::slug($title),
                'excerpt' => $faker->paragraph(),
                'content' => "<p>" . implode("</p><p>", $faker->paragraphs(5)) . "</p>",
                'status' => 'published',
                'published_at' => $faker->dateTimeBetween('-1 year', 'now'),
                'allow_comments' => true,
                'allow_reactions' => true,
            ]);
        }
        $this->command->info('Created 10 Blog Posts.');

        // 4. Create Events
        for ($i = 1; $i <= 5; $i++) {
            Event::create([
                'title' => $faker->sentence(4) . ' Meeting',
                'description' => $faker->paragraph(),
                'start_date' => $faker->dateTimeBetween('-1 month', '+2 months')->format('Y-m-d H:i:s'),
                'end_date' => null,
                'location' => $faker->randomElement(['Community Hall', 'Chief\'s Camp', 'Primary School Grounds']),
                'status' => 'published',
            ]);
        }
        $this->command->info('Created 5 Events.');

        // 5. Create Documents
        for ($i = 1; $i <= 5; $i++) {
            Document::create([
                'title' => $faker->catchPhrase() . ' Report',
                'file_path' => 'sample-path.pdf',
                'category' => $faker->randomElement(['Minutes', 'Financial', 'General']),
            ]);
        }
        $this->command->info('Created 5 Public Documents.');

        // 6. Add Comments and Reactions to Posts
        $reactionTypes = ['like', 'heart', 'star'];
        foreach ($posts as $post) {
            // Add 3-8 comments per post
            $numComments = rand(3, 8);
            $commentUsers = $users->random($numComments);
            foreach ($commentUsers as $user) {
                Comment::create([
                    'body' => $faker->paragraph(),
                    'user_id' => $user->id,
                    'commentable_id' => $post->id,
                    'commentable_type' => Post::class,
                    'is_approved' => true,
                ]);
            }

            // Add 5-15 reactions per post
            $numReactions = rand(5, 15);
            $reactionUsers = $users->random($numReactions);
            foreach ($reactionUsers as $user) {
                Reaction::create([
                    'type' => $faker->randomElement($reactionTypes),
                    'user_id' => $user->id,
                    'reactionable_id' => $post->id,
                    'reactionable_type' => Post::class,
                ]);
            }
        }
        $this->command->info('Added interactive Comments and Reactions.');
        
        $this->command->info('QA Seeding completed successfully!');
    }
}
